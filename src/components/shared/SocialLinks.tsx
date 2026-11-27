import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { socialLinks } from "../../data/profile";
import type { SocialIconKey } from "../../types";

const icons: Record<SocialIconKey, typeof FaGithub> = { linkedin: FaLinkedinIn, github: FaGithub, mail: FaEnvelope };

export default function SocialLinks({ className }: { className: string }) {
  return (
    <ul className={className}>
      {socialLinks.map(({ label, href, icon }) => {
        const Svg = icons[icon];
        const external = href.startsWith("http");
        return (
          <li key={label}>
            <a href={href} aria-label={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <Svg aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
