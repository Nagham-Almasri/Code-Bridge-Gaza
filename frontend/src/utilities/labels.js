// Readable names for the values saved at sign-up (see CareerInputs).
const MAJOR_LABELS = {
  frontend: "Front-End Developer",
  backend: "Back-End Developer",
  fullstack: "Full-Stack Developer",
  uiux: "UI/UX Designer",
  mobileapp: "Mobile App Developer",
  dataanalyst: "Data Analyst",
  aiml: "AI/Machine Learning Engineer",
  cybersecurity: "Cybersecurity",
  softwareengineer: "Software Engineer",
  other: "Other",
};

const EXPERIENCE_LABELS = {
  student: "Student",
  freshgraduate: "Fresh Graduate",
  junior: "Junior",
  midlevel: "Mid Level",
};

export function formatMajor(value) {
  if (!value) return "";
  return MAJOR_LABELS[String(value).toLowerCase()] || value;
}

export function formatExperience(value) {
  if (!value) return "";
  return EXPERIENCE_LABELS[String(value).toLowerCase()] || value;
}
