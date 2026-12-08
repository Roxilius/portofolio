"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <Button variant="outline" size="lg" className="h-10 px-4" onClick={copy}>
      {status === "copied" ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
      <span>{status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy email"}</span>
      <span className="sr-only" aria-live="polite">
        {status === "copied" ? "Email address copied to clipboard" : ""}
      </span>
    </Button>
  );
}
