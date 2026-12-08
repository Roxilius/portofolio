"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/**
 * Both icons are always rendered and swapped with the `dark:` variant,
 * so server and client markup match and there is no hydration flash.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle light and dark theme"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <SunIcon className="hidden dark:block" aria-hidden />
          <MoonIcon className="block dark:hidden" aria-hidden />
        </Button>
      </TooltipTrigger>
      <TooltipContent sideOffset={6}>Toggle theme</TooltipContent>
    </Tooltip>
  );
}
