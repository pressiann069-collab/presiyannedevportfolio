import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Social = { name: string; href: string; Icon: IconType; hover: string };

const socials: Social[] = [
  { name: "LinkedIn", href: site.linkedin, Icon: FaLinkedinIn, hover: "hover:bg-[#0a66c2]" },
  {
    name: "Instagram",
    href: site.instagram,
    Icon: FaInstagram,
    hover: "hover:bg-[linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)]",
  },
  { name: "TikTok", href: site.tiktok, Icon: FaTiktok, hover: "hover:bg-[#ff0050]" },
  { name: "Facebook", href: site.facebook, Icon: FaFacebookF, hover: "hover:bg-[#1877f2]" },
  { name: "X", href: site.x, Icon: FaXTwitter, hover: "hover:bg-black" },
  { name: "YouTube", href: site.youtube, Icon: FaYoutube, hover: "hover:bg-[#ff0000]" },
  { name: "GitHub", href: site.github, Icon: FaGithub, hover: "hover:bg-[#333]" },
];

export function SocialLinks({
  size = "md",
  className,
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const box = size === "sm" ? "h-9 w-9 text-[15px]" : "h-11 w-11 text-lg";
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {socials.map(({ name, href, Icon, hover }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={name}
            title={name}
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-transparent hover:text-white focus-visible:outline-2 focus-visible:outline-primary",
              box,
              hover,
            )}
          >
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
