import type { StaticImageData } from "next/image";

import anime from "@/assets/anime.png";
import bacco from "@/assets/bacco.png";
import laptop from "@/assets/laptop.png";

export type Project = {
  slug: string;
  title: string;
  /** Short label shown above the title, e.g. "Full-stack e-commerce". */
  kind: string;
  summary: string;
  tech: string[];
  /** Repository URL. Leave undefined to hide the button. */
  github?: string;
  /** Live demo URL. Leave undefined to hide the button. */
  demo?: string;
  /**
   * Screenshot, imported from src/assets so next/image can optimize it.
   * Leave undefined to show a text-only card.
   */
  image?: StaticImageData;
};

/*
 * Edit this list to update the Projects section.
 * To add a screenshot: put the file in src/assets/, import it above,
 * and set `image` on the project.
 */
export const projects: Project[] = [
  {
    slug: "streaming-anime",
    title: "Streaming Anime Web App",
    kind: "Frontend · SPA",
    summary:
      "A streaming site with live search, genre filters and HLS playback. It goes through a GitLab CI pipeline with Trivy image scanning and runs in Docker behind Nginx.",
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "hls.js", "GitLab CI"],
    github: "https://github.com/Roxilius/anime-fe",
    demo: "https://roxilius-anime.vercel.app",
    image: anime,
  },
  {
    slug: "rhythm-reef",
    title: "Rhythm Reef",
    kind: "Full-stack e-commerce",
    summary:
      "An online store for musical instruments. The Spring Boot REST API handles the catalog, cart, inventory and checkout, with JWT auth through Spring Security.",
    tech: ["React", "TypeScript", "Spring Boot", "Spring Security", "MySQL", "Tailwind CSS"],
    github: undefined,
    demo: undefined,
    image: undefined,
  },
  {
    slug: "electronic-store",
    title: "Electronic Store",
    kind: "Server-rendered e-commerce",
    summary:
      "A server-rendered online store with a product catalog, cart, orders and role-based access. Login works with either JWT or sessions.",
    tech: ["Spring Boot", "Thymeleaf", "Spring Security", "JPA/Hibernate", "MySQL", "Bootstrap"],
    github: "https://github.com/Roxilius/fajri_roxilius_store",
    image: laptop,
  },
  {
    slug: "bacco-store",
    title: "Bacco Store",
    kind: "Terminal POS",
    summary:
      "A point-of-sale app that runs in the terminal, written in C. It handles inventory, stock, a cart and checkout, and saves everything to files.",
    tech: ["C", "File I/O", "Structs"],
    github: "https://github.com/Roxilius/Projeck-C",
    image: bacco,
  },
];
