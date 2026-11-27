import { profile } from "../../data/profile";
import { Link } from "../../router";
import SocialLinks from "../shared/SocialLinks";

export default function Footer() {
  return (
    <footer className="site-footer">
      <SocialLinks className="row-social" />
      <p>
        © {new Date().getFullYear()} | {profile.name}. All rights reserved.
      </p>
      <p className="footer-links">
        <Link href="/projects">Projects</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/#contact">Contact</Link>
      </p>
    </footer>
  );
}
