import InfoPage from "@/app/_Components/InfoPage/InfoPage";

export const metadata = {
  title: "Help & Support | CodeBridge Gaza",
};

const sections = [
  {
    title: "I did not receive my verification code",
    text: "Check your spam folder first. The code is valid for 5 minutes, and you can ask for a new one from the verification page.",
  },
  {
    title: "I forgot my password",
    text: "Choose \"Forgot Password?\" on the login page and enter your email. We will send you a code to set a new password.",
  },
  {
    title: "I cannot apply for a job",
    text: "You need a CV on your account before you can apply. Create one in the CV Generator, then return to the job. You can apply to each job once.",
  },
  {
    title: "How do I know if a company replied?",
    text: "Your dashboard shows the status of every application, and we email you when a company accepts or rejects it.",
  },
  {
    title: "My company posted a job but developers cannot see it",
    text: "Every new job is reviewed by an admin before it is published. You can follow its approval status in My Jobs.",
  },
];

export default function SupportPage() {
  return (
    <InfoPage
      title="Help & Support"
      intro="Answers to the most common questions about using CodeBridge Gaza."
      sections={sections}
    />
  );
}
