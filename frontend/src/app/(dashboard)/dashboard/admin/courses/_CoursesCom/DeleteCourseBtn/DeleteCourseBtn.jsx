'use client'
import { deleteCourse } from '@/app/apis/courses/deleteCourse.action';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import { toast } from 'react-toastify';

export default function DeleteCourseBtn({children , id , cls}) {
const queryClient = useQueryClient();

const { mutate: deleteCourseMutation, isPending } = useMutation({
  mutationFn: deleteCourse,

  onSuccess: () => {
    queryClient.invalidateQueries(["adminCourses",'recommend courses','enrollmentsCourses']);

    queryClient.invalidateQueries({
      queryKey: ["courseDetails", id],
    });

    toast.success("Course deleted successfully");
  },

  onError: (error) => {
    toast.error(error.message || "Failed to delete course");
  },
});
  return (
    <div  onClick={() => !isPending && deleteCourseMutation(id)}
    className={`${cls} ${isPending ? "opacity-50 pointer-events-none" : ""}`}>{children}</div>
  )
}
