'use client'
import { enrollCourse } from '@/app/apis/courses/enrollCourse.action'
import { unwrapAction } from "@/utilities/actionResult";
import { useMutation, useQueryClient } from '@tanstack/react-query'
import React from 'react'
import { toast } from 'react-toastify'

export default function EnrollmentButton({children , id , cls}) {
     const queryClient = useQueryClient();

    const {mutate , data , isPending} = useMutation({
        mutationKey:['enroll',id], 
        mutationFn: unwrapAction(enrollCourse), 
       onSuccess: (data) => {
      toast.success(data?.message || "Enrolled successfully!");
      

      queryClient.invalidateQueries({
        queryKey: ["enrollmentsCourses"],
      });
       queryClient.invalidateQueries({
      queryKey: ["enrollment", id],
    });
queryClient.invalidateQueries({
      queryKey: [ "recommend courses"],
    });


    },

    onError: (error) => {
      toast.error(error.message);
    },
    })
   
    
  return (
    <button
    disabled={isPending}
    type='button'
    onClick={()=>{mutate(id)}}
    className={`${cls} disabled:opacity-50`} >{children}</button>
  )
}
