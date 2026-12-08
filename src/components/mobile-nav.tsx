"use client";

import { MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { profile } from "@/data/profile";
import { sections } from "@/lib/sections";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <MenuIcon aria-hidden />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-xs">
        <SheetHeader className="border-b">
          <SheetTitle>{profile.name}</SheetTitle>
          <SheetDescription className="label-mono">{profile.role}</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-2">
          <ul className="flex flex-col">
            {sections.map((s) => (
              <li key={s.id}>
                <SheetClose asChild>
                  <a
                    href={`#${s.id}`}
                    className="flex items-baseline gap-4 rounded-md px-2 py-3 text-base hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                  >
                    <span className="font-mono text-xs text-muted-foreground">{s.index}</span>
                    {s.title}
                  </a>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
