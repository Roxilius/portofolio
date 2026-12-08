import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiInstagram } from "react-icons/si";

import type { Social } from "@/data/profile";

const icons: Record<Social["label"], IconType> = {
  LinkedIn: FaLinkedinIn,
  GitHub: SiGithub,
  Instagram: SiInstagram,
};

export function SocialIcon({ label, className }: { label: Social["label"]; className?: string }) {
  const Icon = icons[label];
  return <Icon className={className} aria-hidden />;
}
