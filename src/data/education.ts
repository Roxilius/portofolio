export type Education = {
  school: string;
  degree: string;
  location: string;
  start: string;
  end: string;
  gpa: string;
};

export type Mentoring = {
  role: string;
  organization: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
};

export const education: Education[] = [
  {
    school: "PASIM National University",
    degree: "Bachelor of Informatics Engineering (S1 Teknik Informatika)",
    location: "Bandung",
    start: "Sep 2022",
    end: "Oct 2026",
    gpa: "3.46 / 4.00",
  },
];

export const mentoring: Mentoring[] = [
  {
    role: "Student Programming Instructor",
    organization: "PASIM National University",
    location: "Bandung",
    start: "Sep 2023",
    end: "Jul 2025",
    highlights: [
      "My program advisor picked me to teach C and Java to junior students for two academic years, from basic syntax to OOP, debugging and writing clean code.",
      "Ran a 3-month web development module (May to Aug 2024) where students built responsive pages through small projects.",
    ],
  },
];
