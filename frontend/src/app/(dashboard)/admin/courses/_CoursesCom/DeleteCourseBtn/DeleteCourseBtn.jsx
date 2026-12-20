'use client'
import { deleteCourse } from '@/app/apis/courses/deleteCourse.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import { toast } from 'react-toastify';

export default function DeleteCourseBtn({children , id , cls}) {
const queryClient = useQueryClient();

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

    await queryClient.invalidateQueries({
      queryKey: ["adminCourses",'recommend courses','enrollmentsCourses'],
    });
  },

  onError: (error) => {
    toast.error(error.message);
  },
});
  return (
    <div  onClick={() => !isPending && mutate(id)}
    className={`${cls} ${isPending ? "opacity-50 pointer-events-none" : ""}`}>{children}</div>
  )
}
