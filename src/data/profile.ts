export type Social = {
  label: "LinkedIn" | "GitHub" | "Instagram";
  href: string;
  handle: string;
};

export type Fact = {
  term: string;
  detail: string;
};

export const profile = {
  name: "Fajri Khairan Masti",
  initials: "FK",
  role: "Backend Developer",
  location: "South Jakarta, Indonesia",
  email: "fajrikhairan08@gmail.com",

  /** Main line in the hero. */
  headline:
    "I build backend systems for business operations: billing, supply chain, and the ERP integrations behind them.",

  /** Short supporting line under the headline. */
  intro: "Mostly Java and Spring Boot, sometimes NestJS, and React when a project needs a frontend.",

  /** Used for <meta name="description"> and Open Graph. */
  seoDescription:
    "Fajri Khairan Masti, backend developer in South Jakarta. Java, Spring Boot WebFlux, NestJS, Kafka and RabbitMQ. Has built ERP-connected supply chain and billing systems.",

  about: [
    "My last project was a billing platform at PT Anabatic Technologies, where I was placed by PT IDStar Cipta Teknologi. It takes the monthly payroll recap for outsourced staff and turns it into billing requests, invoices and journal entries in Business Central.",
    "Before that, I was the only backend developer on a supply chain platform for Haos Marketing in Malaysia. It runs on Spring WebFlux, syncs with their AutoCount ERP through Kafka, and is used in production by 30 distributors and more than 900 merchandisers.",
    "I like the unglamorous parts of backend work: making sure a message never gets processed twice, that an approval can't skip a step, and that there are tests to prove it. I finished my Informatics Engineering degree at PASIM while working.",
  ],

  facts: [
    { term: "Based in", detail: "South Jakarta, Indonesia" },
    {
      term: "Domain",
      detail: "Supply chain, billing and invoicing, ERP",
    },
    {
      term: "Degree",
      detail: "Bachelor of Informatics Engineering, PASIM National University",
    },
  ] satisfies Fact[],

  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/fajri-khairan/",
      handle: "in/fajri-khairan",
    },
    {
      label: "GitHub",
      href: "https://github.com/Roxilius",
      handle: "Roxilius",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/roxilius___/",
      handle: "@roxilius___",
    },
  ] satisfies Social[],
} as const;
