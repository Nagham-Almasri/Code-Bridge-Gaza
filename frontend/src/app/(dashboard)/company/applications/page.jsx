import ApplicationsHeader from "./_ApplicationsComp/ApplicationsHeader/ApplicationsHeader";
import ApplicationsTitle from "./_ApplicationsComp/ApplicationsTitle/ApplicationsTitle";
import ApplicationsList from "./_ApplicationsComp/ApplicationsList/ApplicationsList";

export default function ApplicationsPage() {
  return (
    <div className="min-h-full bg-[#F6F8FC]">
      <ApplicationsHeader />

      <div className="mx-auto w-full max-w-[1600px] space-y-10 px-5 py-8 md:px-8 lg:px-10">
        <ApplicationsTitle />

        <ApplicationsList applications={[]} />
      </div>
    </div>
  );
}


// // Temporary mock data for UI testing


// import ApplicationsHeader from "./_ApplicationsComp/ApplicationsHeader/ApplicationsHeader";
// import ApplicationsTitle from "./_ApplicationsComp/ApplicationsTitle/ApplicationsTitle";
// import ApplicationsList from "./_ApplicationsComp/ApplicationsList/ApplicationsList";

// const applications = [
//   {
//     _id: "1",
//     applicant: {
//       name: "Ahmed Ali",
//       email: "ahmed@example.com",
//     },
//     status: "pending",
//     createdAt: "2026-12-10",
//   },
//   {
//     _id: "2",
//     applicant: {
//       name: "Sara Mohammed",
//       email: "sara@example.com",
//     },
//     status: "accepted",
//     createdAt: "2026-12-12",
//   },
//   {
//     _id: "3",
//     applicant: {
//       name: "Omar Hassan",
//       email: "omar@example.com",
//     },
//     status: "rejected",
//     createdAt: "2026-12-14",
//   },
//   {
//     _id: "4",
//     applicant: {
//       name: "Nour Khaled",
//       email: "nour@example.com",
//     },
//     status: "reviewed",
//     createdAt: "2026-12-15",
//   },
// ];

// export default function ApplicationsPage() {
//   return (
//     <div className="min-h-full bg-[#F6F8FC]">
//       <ApplicationsHeader />

//       <div className="mx-auto w-full max-w-[1600px] space-y-10 px-5 py-8 md:px-8 lg:px-10">
//         <ApplicationsTitle />

//         <ApplicationsList applications={applications} />
//       </div>
//     </div>
//   );
// }