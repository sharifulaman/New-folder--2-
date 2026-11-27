export const SITE_URL = "https://sharifulaman.pages.dev/";

/** Wordmark: "sharifulaman" in white, ".dev" in ash grey. Links to the live site. */
export default function Brand({ className = "" }: { className?: string }) {
  return (
    <a className={`brand ${className}`} href={SITE_URL} aria-label="sharifulaman.dev, home">
      sharifulaman<span>.dev</span>
    </a>
  );
}
