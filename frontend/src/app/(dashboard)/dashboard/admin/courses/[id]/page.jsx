
import React from 'react'
import AdminCourseDetails from '../_CoursesCom/AdminCourseDetails/AdminCourseDetails';

export default async function page({params}) {
       const { id } = await params;
  return (
    <div className='p-7'>
        <AdminCourseDetails id={id}/>
    </div>
  )
}
