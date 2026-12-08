import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import { SiGithub } from "react-icons/si";

import { TechList } from "@/components/tech-list";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

function ProjectMedia({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="overflow-hidden border-b">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          placeholder="blur"
          sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
          className="aspect-video h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/project:scale-[1.04]"
        />
      </div>
    );
  }

  // Fallback for projects without a screenshot yet: a hatched "missing figure".
  return (
    <div
      aria-hidden
      className="grid aspect-video w-full place-items-center border-b bg-[repeating-linear-gradient(135deg,var(--border)_0_1px,transparent_1px_10px)]"
    >
      <span className="label-mono rounded-sm border bg-card px-2.5 py-1">No preview yet</span>
    </div>
  );
}

export function ProjectCard({
  project,
  index,
  className,
}: {
  project: Project;
  index: number;
  className?: string;
}) {
  const label = `P-${String(index + 1).padStart(2, "0")}`;
  const hasLinks = Boolean(project.github || project.demo);

  return (
    <Card
      className={cn(
        "group/project w-full gap-0 rounded-md py-0 shadow-none transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:ring-foreground/30 focus-within:ring-foreground/30",
        className,
      )}
    >
      <ProjectMedia project={project} />
      <CardHeader className="gap-2 pt-5">
        <p className="label-mono">
          {label} · {project.kind}
        </p>
        <CardTitle className="text-lg font-semibold tracking-tight">
          <h3>{project.title}</h3>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 pt-3 pb-5">
        <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <TechList items={project.tech} className="mt-auto" />
      </CardContent>
      {hasLinks ? (
        <CardFooter className="gap-2 bg-transparent">
          {project.github ? (
            <Button asChild variant="outline" size="sm">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
              >
                <SiGithub data-icon="inline-start" aria-hidden />
                Source
              </a>
            </Button>
          ) : null}
          {project.demo ? (
            <Button asChild variant="ghost" size="sm" className="group/demo">
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo (opens in a new tab)`}
              >
                Live demo
                <ArrowUpRightIcon
                  data-icon="inline-end"
                  aria-hidden
                  className="transition-transform group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5"
                />
              </a>
            </Button>
          ) : null}
        </CardFooter>
      ) : null}
    </Card>
  );
}
