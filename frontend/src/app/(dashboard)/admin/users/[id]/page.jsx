import UserDetailsView from "./_UserDetailsComp/UserDetailsView/UserDetailsView";

export default async function page({ params }) {
  const { id } = await params;

  return <UserDetailsView id={id} />;
}