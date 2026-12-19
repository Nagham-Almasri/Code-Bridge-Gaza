import CompanyDetailsView from "./_CompanyDetailsComp/CompanyDetailsView/CompanyDetailsView";

export default async function page({ params }) {
  const { id } = await params;

  return <CompanyDetailsView id={id} />;
}