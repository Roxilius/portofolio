export type SkillGroup = {
  category: string;
  items: string[];
};

/** Mirrors the "Technical Skills" block of the CV. */
export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Java", "TypeScript", "JavaScript", "SQL", "C", "HTML", "CSS"],
  },
  {
    category: "Backend",
    items: [
      "Spring Boot",
      "Spring WebFlux",
      "Spring Security",
      "R2DBC",
      "JPA/Hibernate",
      "Node.js",
      "NestJS",
      "TypeORM",
      "Express.js",
      "REST API",
      "Swagger/OpenAPI",
    ],
  },
  {
    category: "Frontend",
    items: ["React", "Tailwind CSS", "Bootstrap", "Framer Motion", "Vite"],
  },
  {
    category: "Data & Messaging",
    items: [
      "PostgreSQL",
      "MySQL",
      "MariaDB",
      "Redis",
      "Kafka",
      "RabbitMQ",
      "BullMQ",
      "Elasticsearch",
      "ChromaDB",
      "Flyway",
    ],
  },
  {
    category: "Microservices",
    items: [
      "Spring Cloud Gateway",
      "Eureka",
      "Resilience4j",
      "Transactional Outbox",
      "Event-Driven Architecture",
    ],
  },
  {
    category: "ERP Integration",
    items: ["Business Central", "AutoCount"],
  },
  {
    category: "Testing",
    items: ["JUnit", "Mockito", "Jest"],
  },
  {
    category: "Cloud & DevOps",
    items: ["Docker", "Nginx", "GitLab CI/CD", "AWS S3", "VPS", "Git", "GitHub", "GitLab"],
  },
  {
    category: "Familiar with",
    items: ["Kubernetes", "Grafana", "Quarkus", "Next.js", "C++"],
  },
];
