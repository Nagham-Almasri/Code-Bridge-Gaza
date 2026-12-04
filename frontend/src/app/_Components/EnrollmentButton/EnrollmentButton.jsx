'use client'
import { enrollCourse } from '@/app/apis/courses/enrollCourse.action'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import { toast } from 'react-toastify'

export default function EnrollmentButton({children , id , cls}) {
     const queryClient = useQueryClient();

    const {mutate , data} = useMutation({
        mutationKey:['enroll',id], 
        mutationFn: enrollCourse, 
           onSuccess: (data) => {
      toast.success(data?.message || "Enrolled successfully!");
       console.log(data , 'enrolled data');

      queryClient.invalidateQueries({
        queryKey: ["enrollments courses", "recommend courses"],
      });

    },

    onError: (error) => {
      toast.error(error.message);
    },
    })
   
    
  return (
    <button
    type='button'
    onClick={()=>{mutate(id)}}
    className={cls} >{children}</button>
  )
}
