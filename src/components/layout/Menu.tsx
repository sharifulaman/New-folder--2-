import { createContext, type CSSProperties, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { navigation } from "../../data/profile";
import { Link, useLocation } from "../../router";
import SocialLinks from "../shared/SocialLinks";

interface MenuCtx {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const Ctx = createContext<MenuCtx | null>(null);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpenState] = useState(false);
  const setOpen = useCallback((v: boolean) => setOpenState(v), []);
  const value = useMemo(() => ({ open, setOpen }), [open, setOpen]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

const useMenu = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useMenu must be used inside MenuProvider");
  return ctx;
};

export function MenuButton({ className = "" }: { className?: string }) {
  const { open, setOpen } = useMenu();
  return (
    <button
      type="button"
      className={`menu-btn ${className}`}
      aria-label="Open menu"
      aria-controls="menu"
      aria-expanded={open}
      data-menu-trigger
      onClick={() => setOpen(true)}
    >
      <span />
      <span />
      <span />
    </button>
  );
}

/** Full-screen navigation. Marks #app-content inert while open. */
export function MenuOverlay() {
  const { open, setOpen } = useMenu();
  const { path } = useLocation();
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const content = document.getElementById("app-content");
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (content) content.inert = open;
    if (open) {
      wasOpen.current = true;
      const t = window.setTimeout(() => closeRef.current?.focus(), 50);
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener("keydown", onKey);
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      document.querySelector<HTMLElement>("[data-menu-trigger]")?.focus({ preventScroll: true });
    }
    return undefined;
  }, [open, setOpen]);

  return (
    <div className={`overlay${open ? " open" : ""}`} id="menu" role="dialog" aria-modal="true" aria-label="Menu">
      <button ref={closeRef} type="button" className="close" aria-label="Close menu" onClick={() => setOpen(false)}>
        &times;
      </button>
      <nav>
        {navigation.map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            style={{ "--delay": open ? `${80 + i * 35}ms` : "0ms" } as CSSProperties}
            aria-current={item.href === path ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <SocialLinks className="overlay-social" />
    </div>
  );
}
