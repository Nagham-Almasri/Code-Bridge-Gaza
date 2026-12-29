import { BadGatewayException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';
import { randomUUID } from 'crypto';
import type { UploadApiResponse } from 'cloudinary';

export type ImageFolder = 'COMPANY' | 'PROFILE' | 'COURSE';

export interface UploadedImage {
  url: string;
  publicId: string;
}
export interface UploadedFile {
  url: string;
  publicId: string;
}
// A 1x1 PNG, used only to repeat a rejected upload and read Cloudinary's reply.
const PROBE_IMAGE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name);

  constructor(private readonly configService: ConfigService) {
    cloudinary.config({
      cloud_name: this.configService.get<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get<string>('CLOUDINARY_API_SECRET'),
      secure: true,
    });
  }

  async uploadImage(
    file: Express.Multer.File,
    folder: ImageFolder,
    entityId: string,
  ): Promise<UploadedImage> {
    const publicId = randomUUID();

    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `${folder}/${entityId}`,
          public_id: publicId,
          resource_type: 'image',
        },
        (error, result) => {
          if (error) {
            reject(this.uploadFailed(error));
            return;
          }

          if (!result) {
            reject(new Error('Cloudinary returned no result'));
            return;
          }

          resolve(result);
        },
      );

      stream.end(file.buffer);
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
    };
  }

  // The cloudinary package drops the reply body for some status codes (403
  // among them), so the log only said "unexpected status code". Log what we
  // know, read the real reason in the background, and send the client a clear
  // error instead of a 500.
  private uploadFailed(error: { http_code?: number; message?: string }) {
    this.logger.error(
      `Cloudinary upload failed (${error.http_code ?? 'no status'}): ${error.message}`,
    );
    if (error.http_code === 403) void this.logRejectionReason();
    return new BadGatewayException(
      'The file storage service rejected the upload. Please try again later.',
    );
  }

  private async logRejectionReason(): Promise<void> {
    try {
      const cloudName = this.configService.get<string>('CLOUDINARY_CLOUD_NAME');
      const apiKey = this.configService.get<string>('CLOUDINARY_API_KEY') ?? '';
      const apiSecret =
        this.configService.get<string>('CLOUDINARY_API_SECRET') ?? '';
      const params = {
        folder: 'diagnostics',
        timestamp: Math.round(Date.now() / 1000),
      };
      const body = new FormData();
      body.append('file', PROBE_IMAGE);
      body.append('api_key', apiKey);
      body.append('timestamp', String(params.timestamp));
      body.append('folder', params.folder);
      body.append(
        'signature',
        cloudinary.utils.api_sign_request(params, apiSecret),
      );
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        { method: 'POST', body },
      );
      const text = (await res.text()).slice(0, 500);
      this.logger.warn(`Cloudinary probe upload: ${res.status} ${text}`);
      if (res.ok) {
        const { public_id } = JSON.parse(text) as { public_id?: string };
        if (public_id) await cloudinary.uploader.destroy(public_id);
      }
    } catch (probeError) {
      this.logger.warn(
        `Cloudinary probe upload could not run: ${String(probeError)}`,
      );
    }
  }

  async deleteImage(publicId: string): Promise<void> {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: 'image',
    });
  }

  async uploadPDF(pdfBuffer: Buffer, userId: string): Promise<UploadedFile> {
    // A raw file keeps the extension from its public id, so the link ends in
    // .pdf and the browser opens it as a PDF instead of a file with no type.
    const publicId = `${randomUUID()}.pdf`;

    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `CV/${userId}`,
          public_id: publicId,
          resource_type: 'raw',
          type: 'upload',
          access_mode: 'public',
        },
        (error, result) => {
          if (error) {
            reject(this.uploadFailed(error));
            return;
          }

          if (!result) {
            reject(new Error('Cloudinary returned no result'));
            return;
          }

          resolve(result);
        },
      );

      stream.end(pdfBuffer);
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
    };
  }

  async deletePDF(publicId: string): Promise<void> {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: 'raw',
    });
  }
}
