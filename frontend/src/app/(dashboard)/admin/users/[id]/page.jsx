import UserDetailsView from "./_UsersDetailsComp/UserDetailsView/UserDetailsView";

export default async function page({ params }) {
  const { id } = await params;

  return <UserDetailsView id={id} />;
}