// TODO(neeraj): the linked resume is outdated. Upload the new file and paste its link
// here; every Resume button on the site reads this one value.
const RESUME_URL =
  "https://drive.google.com/file/d/1NBJsTM8Wwx3Skz2Rv5a6HW7s7XHX_Cz1/view?usp=sharing";

export const site = {
  name: "Neeraj P Rao",
  url: "https://neerajprao.vercel.app",
  title: "Neeraj P Rao | LLM, Speech & Vision Systems",
  headline:
    "Final-year CSE (AI/ML) student building LLM, speech and vision systems, and measuring how well they work.",
  // The same sentence in three parts, so the hero can colour the key phrase.
  headlineStart: "Final-year CSE (AI/ML) student building ",
  headlineKey: "LLM, speech and vision systems",
  headlineEnd: ", and measuring how well they work.",
  subline: "RV University, Bengaluru. Graduating 2027.",
  description:
    "Final-year CSE (AI/ML) student at RV University, Bengaluru, building LLM, speech and vision systems and measuring how well they work. Projects, results and code.",
  email: "neerajprao113838@gmail.com",
  github: "https://github.com/neerajprao",
  linkedin: "https://www.linkedin.com/in/neeraj-p-rao/",
  resume: RESUME_URL,
} as const;

export const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
