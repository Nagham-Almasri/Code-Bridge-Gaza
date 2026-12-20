import InfoPage from "@/app/_Components/InfoPage/InfoPage";

export const metadata = {
  title: "Privacy Policy | CodeBridge Gaza",
};

const sections = [
  {
    title: "What we keep",
    text: "Your account details (name, email, major, experience level and skills), the profile information and photo you add, your CV, your course progress, your job applications and your conversations with the AI assistant. Passwords are stored in encrypted form and cannot be read.",
  },
  {
    title: "Who can see it",
    text: "When you apply for a job, that company can see your name, email, photo, major, experience level and CV. Platform admins can see accounts in order to manage them.",
  },
  {
    title: "Your CV file",
    text: "Your CV is stored as a file with a private link that is shared with the companies you apply to. Anyone who has that link can open the file, so do not put sensitive information in your CV.",
  },
  {
    title: "The AI assistant",
    text: "To answer you, your messages and parts of your profile (name, major, job title, experience level, skills and career interests) are sent to an external AI provider. Do not share passwords or sensitive information in the chat.",
  },
  {
    title: "Services we use",
    text: "Files are stored with Cloudinary, data is stored in MongoDB Atlas, and emails are sent through Gmail.",
  },
  {
    title: "Cookies",
    text: "We use a cookie only to keep you signed in.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      intro="CodeBridge Gaza is a graduation project. This page explains which information the platform keeps and who can see it."
      sections={sections}
    />
  );
}
