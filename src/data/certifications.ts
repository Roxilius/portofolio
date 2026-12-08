export type CertificationGroup = {
  issuer: string;
  /** Program or organization the issuer belongs to, if any. */
  program?: string;
  courses: string[];
};

export const certifications: CertificationGroup[] = [
  {
    issuer: "PUB (Pemberdayaan Umat Berkelanjutan)",
    program: "PASIM National University",
    courses: [
      "Java Spring Boot",
      "Back End Fundamentals (Java)",
      "Advanced Back End (Java)",
      "Logic & Algorithms (C)",
      "Data Structures (C)",
      "Database (MySQL)",
      "Web Fundamentals (HTML, CSS, JavaScript)",
      "Git & GitHub",
      "React Fundamentals",
    ],
  },
  {
    issuer: "PT IDStar Cipta Teknologi",
    courses: ["Java Spring Boot"],
  },
];
