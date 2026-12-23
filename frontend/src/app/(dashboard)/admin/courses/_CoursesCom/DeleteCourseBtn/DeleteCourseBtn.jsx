'use client'
import { deleteCourse } from '@/app/apis/courses/deleteCourse.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react'
import { toast } from 'react-toastify';

export default function DeleteCourseBtn({children , id , cls , redirectTo}) {
const queryClient = useQueryClient();
const router = useRouter();

const { mutate, isPending } = useMutation({
  mutationFn: async (id) => {
    const response = await deleteCourse(id);

    if (!response.success) {
      throw new Error(response.message);
    }

    return response;
  },

  onSuccess: async (response) => {
    toast.success(response.message);

    if (redirectTo) router.replace(redirectTo);

    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["adminCourses"] }),
      queryClient.invalidateQueries({ queryKey: ["adminDashboard"] }),
    ]);
  },

  onError: (error) => {
    toast.error(error.message);
  },
});

  function handleDelete() {
    if (isPending) return;

    if (window.confirm("Are you sure you want to delete this course?")) {
      mutate(id);
    }
  }

  return (
    <div  onClick={handleDelete}
    className={`${cls} ${isPending ? "opacity-50 pointer-events-none" : ""}`}>{children}</div>
  )
}
