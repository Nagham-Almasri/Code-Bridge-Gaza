import CourseDetails from "./CourseDetails/CourseDetails";


export default async function page({ params }) {
    const { id } = await params;
    
  return (
    <div className="p-6">
 <CourseDetails id={id}/>
    </div>
  )
}
