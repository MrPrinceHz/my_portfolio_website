export interface DisclosureConfig {
  /**
   * Toggle to true if public disclosure approval for remaining named products
   * or BSPs (AutoNgage, AskAI, Airtel IQ, Route Mobile, Auto Insights) is pending.
   * Client OEM identity (and retail sub-brand names) remain private in all modes.
   */
  anonymizeClientNames: boolean;
}

export interface ContactConfig {
  /**
   * Email address (or null to omit from UI).
   */
  email: string | null;
  /**
   * LinkedIn profile URL (or null to omit from UI).
   */
  linkedinUrl: string | null;
  /**
   * GitHub profile URL (or null to omit from UI).
   */
  githubUrl: string | null;
  /**
   * Resume PDF path (e.g. "/resume.pdf") or external URL (or null to omit).
   */
  resumePath: string | null;
}

export const disclosureConfig: DisclosureConfig = {
  anonymizeClientNames: false,
};

export const contactConfig: ContactConfig = {
  email: "prince.hazarika2003@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/princehazarika/",
  githubUrl: "https://github.com/MrPrinceHz",
  resumePath:
    "https://drive.google.com/file/d/1wpoIqsa2kqTZ-4wMnsjI9VvmeekTCdbr/view?usp=sharing",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Highlights", href: "#highlights" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const seoConfig = {
  name: "Prince Hazarika",
  role: "AI/ML Engineer",
  title: "Prince Hazarika — AI/ML Engineer | Generative AI & Multi-Agent Systems",
  description:
    "Portfolio of Prince Hazarika, an AI/ML Engineer building production-ready Generative AI systems, multi-agent orchestration, real-time LLM streaming, and backend architectures.",
};
