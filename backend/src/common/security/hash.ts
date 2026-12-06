import bcrypt from 'bcrypt';

export async function hash(
  plaintext: string,
  salt = Number(process.env.SALT) || 10,
): Promise<string> {
  return await bcrypt.hash(plaintext, salt);
}

export async function compare(
  plaintext: string,
  hashData: string,
): Promise<boolean> {
  return await bcrypt.compare(plaintext, hashData);
}
