"use server";

import { getTokenFun } from "@/utilities/getTokenFun";

export async function deleteCourse(id) {
  try {
    const token = await getTokenFun();

    if (!token) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }

    if (!id) {
      return {
        success: false,
        message: "Course ID is required",
      };
    }

    const res = await fetch(
      `${process.env.API}admin/courses/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `ADMIN ${token}`,
        },
        cache: "no-store",
      }
    );

    const payload = await res.json().catch(() => null);

    if (!res.ok) {
      return {
        success: false,
        message: Array.isArray(payload?.message)
          ? payload.message.join(", ")
          : payload?.message || "Failed to delete course",
        statusCode: res.status,
      };
    }

    return {
      success: true,
      message: payload?.message || "Course deleted successfully",
    };

  } catch (error) {
    console.error("Delete Course Error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}