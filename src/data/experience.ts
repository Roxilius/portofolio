export type Experience = {
  role: string;
  company: string;
  /** Client or project the role was placed at. */
  placement: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    role: "Backend Developer (Technical Consultant)",
    company: "PT IDStar Cipta Teknologi",
    placement: "Placed at PT Anabatic Technologies",
    location: "South Jakarta",
    start: "Jul 2026",
    end: "Dec 2026",
    summary:
      "Backend developer on a small team building a platform that turns monthly payroll recaps for outsourced staff into billing requests, invoices and accounting journals. I wrote most of the modules, APIs and database migrations.",
    highlights: [
      "Split the code into three domain modules, each with its own repositories and TypeORM migrations, wired together through NestJS injection tokens.",
      "Built a multi-level approval flow. Approvers come from the submitter's reporting line in SSO, nobody can approve their own request, and overdue items get escalated by email.",
      "Wrote the reconciliation between salary data and billing, plus invoice generation with PPN/PPh tax calculation.",
      "Sent AR journals and G/L entries to Business Central asynchronously through the company's ERP gateway, so every invoice can be traced back to its source data.",
      "Used a transactional outbox: events are saved in the same transaction as the data change, then a BullMQ worker publishes them to RabbitMQ. Consumers ignore duplicates.",
      "Wrote most of the unit tests (190+ Jest spec files).",
    ],
    tech: [
      "Node.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "TypeORM",
      "Redis",
      "BullMQ",
      "RabbitMQ",
      "Jest",
      "Docker",
    ],
  },
  {
    role: "Backend Developer (Technical Consultant)",
    company: "PT IDStar Cipta Teknologi",
    placement: "Placed at Haos Marketing SDN BHD (Malaysia)",
    location: "South Jakarta",
    start: "Aug 2025",
    end: "Jul 2026",
    summary:
      "I was the only backend developer on a microservice platform that runs supply chain operations for Haos Marketing SDN BHD. It's live and used by 30 distributors and 900+ merchandisers.",
    highlights: [
      "Built it with Spring Boot 3 WebFlux and R2DBC on MariaDB.",
      "Connected it to AutoCount ERP over Kafka for 8 document types, including invoices, purchase orders, receipts and quotations. An outbox makes sure nothing gets lost, and consumers drop duplicates.",
      "Set up JWT auth and role-based access with Spring Security, routing with Spring Cloud Gateway and Eureka, and circuit breakers and retries with Resilience4j.",
      "Added Redis caching, Elasticsearch audit logs, S3 file storage and Flyway migrations, and sped up the queries behind the Debt Aging and Purchase Invoice reports.",
      "Shipped the services in Docker behind Nginx, with Swagger docs for the client's team.",
    ],
    tech: [
      "Java 21",
      "Spring Boot 3 WebFlux",
      "R2DBC",
      "MariaDB",
      "Apache Kafka",
      "Redis",
      "Spring Cloud Gateway",
      "Eureka",
      "Docker",
    ],
  },
  {
    role: "Full Stack Developer (Technical Consultant)",
    company: "PT IDStar Cipta Teknologi",
    placement: "Internal project: IDS RAG Chat",
    location: "South Jakarta",
    start: "Jul 2025",
    end: "Oct 2025",
    summary:
      "Built the frontend for an internal AI chat app where employees ask questions about company documents.",
    highlights: [
      "Built the chat UI in React and TypeScript, with streamed answers and Framer Motion transitions.",
      "Helped with the ingestion pipeline that splits documents into chunks and stores them in ChromaDB.",
      "Worked with the backend team on the API integration and deployed the frontend with Docker and Nginx.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "LangChain",
      "OpenAI API",
      "ChromaDB",
      "Docker",
      "Nginx",
    ],
  },
];
