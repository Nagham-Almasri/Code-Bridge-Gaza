import MyEnrollment from "../MyEnrollment/MyEnrollment";

export default async function Page({ params }) {
  const { id } = await params;

  return (<div className="p-8">
     <MyEnrollment id={id} />
  </div>);
}
