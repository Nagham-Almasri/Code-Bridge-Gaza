import React from 'react'
import JobDetailsView from './_JobDetailsCom/JobDetailsView/JobDetailsView';

export default async function page({params}) {
    const { id } = await params;
  return (
    <div>
        <JobDetailsView id={id} />
    </div>
  )
}
