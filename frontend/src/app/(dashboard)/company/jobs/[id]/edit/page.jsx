import EditJobForm from "./EditJobForm/EditJobForm";

export default async function page({ params }) {
  const { id } = await params;

  return <EditJobForm id={id} />;
}