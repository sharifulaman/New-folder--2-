import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

/*
 * A tiny history-API router: enough for a handful of pages without a dependency.
 * The host must rewrite unknown paths to /index.html (see vercel.json and public/_redirects).
 */

interface Location {
  path: string;
  hash: string;
  /** bumps on every navigation, so the same URL clicked twice still scrolls */
  key: number;
}

let current: Location = { path: window.location.pathname, hash: window.location.hash, key: 0 };
const listeners = new Set<() => void>();

const emit = () => {
  current = { path: window.location.pathname, hash: window.location.hash, key: current.key + 1 };
  listeners.forEach((l) => l());
};

window.addEventListener("popstate", emit);

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function navigate(to: string) {
  if (to !== window.location.pathname + window.location.hash) window.history.pushState(null, "", to);
  emit();
}

export function useLocation(): Location {
  return useSyncExternalStore(subscribe, () => current);
}

/** Scrolls to the hash target, or to the top. Called after a route renders. */
export function scrollForLocation(hash: string, smooth: boolean) {
  requestAnimationFrame(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    else window.scrollTo({ top: 0 });
  });
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** An <a> that routes in-app for internal paths and behaves normally otherwise. */
export function Link({ href, onClick, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const internal = href.startsWith("/") && !href.startsWith("//") && !/\.\w+$/.test(href.split("#")[0]);
    if (e.defaultPrevented || !internal || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target) return;
    e.preventDefault();
    navigate(href);
  };
  return <a href={href} onClick={handle} {...rest} />;
}
