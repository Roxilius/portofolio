import { ArrowUpIcon } from "lucide-react";

import { SocialIcon } from "@/components/social-icon";
import { profile } from "@/data/profile";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1">
          <p className="text-sm">
            © {year} {profile.name}
          </p>
        </div>

        <div className="flex items-center gap-1">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} (opens in a new tab)`}
              className="grid size-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <SocialIcon label={s.label} className="size-4" />
            </a>
          ))}
          <a
            href="#top"
            className="ml-3 inline-flex items-center gap-1.5 rounded-md px-2 py-2 font-mono text-xs tracking-wide text-muted-foreground uppercase hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Back to top
            <ArrowUpIcon className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
