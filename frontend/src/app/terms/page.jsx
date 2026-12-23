import InfoPage from "@/app/_Components/InfoPage/InfoPage";

export const metadata = {
  title: "Terms & Conditions | CodeBridge Gaza",
};

const sections = [
  {
    title: "Your account",
    text: "Give correct information when you sign up and keep your password to yourself. You are responsible for what happens through your account.",
  },
  {
    title: "Developers",
    text: "The information in your profile and CV must be true and your own. Applying for a job shares it with the company that posted the job.",
  },
  {
    title: "Companies",
    text: "Post only real opportunities with accurate details, and use applicants' information only for hiring. Every job is reviewed by an admin and may be rejected or removed.",
  },
  {
    title: "No guarantee",
    text: "The platform connects developers with companies. It does not guarantee a job or check every detail in a job post, and it is not part of any agreement between a developer and a company.",
  },
  {
    title: "AI answers",
    text: "The AI assistant can make mistakes. Check important information before you rely on it.",
  },
  {
    title: "Suspending accounts",
    text: "Admins may suspend or delete accounts that break these terms or misuse the platform.",
  },
];

export default function TermsPage() {
  return (
    <InfoPage
      title="Terms & Conditions"
      intro="By creating an account on CodeBridge Gaza you agree to the following."
      sections={sections}
    />
  );
}
