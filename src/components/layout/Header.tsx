"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { mainNav } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { isActivePath } from "@/lib/nav";
import { MobileNav } from "./MobileNav";

/**
 * Fixed header. Transparent over the navy page heroes, solid white once the
 * page is scrolled. Its height never changes, so there is no layout shift.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        solid
          ? "border-b border-line bg-white/95 shadow-[0_6px_24px_-12px_rgb(13_34_64/0.18)] backdrop-blur-md"
          : "border-b border-white/10 bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only z-60 rounded-md bg-accent-500 px-4 py-2 font-semibold text-navy-950 focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-20 w-full max-w-(--container-site) items-center justify-between gap-6 px-5 sm:px-8">
        <Logo tone={solid ? "dark" : "light"} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-md px-3.5 py-2 font-display text-[0.9rem] font-semibold transition-colors ${
                      solid
                        ? active
                          ? "text-navy-900"
                          : "text-navy-900/70 hover:text-navy-900"
                        : active
                          ? "text-white"
                          : "text-white/75 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent-500 transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <Link href="/contact" className={buttonClass("primary")}>
              Get in Touch
            </Link>
          </span>
          <button
            type="button"
            className={`inline-flex size-11 items-center justify-center rounded-md lg:hidden ${
              solid ? "text-navy-900 hover:bg-navy-900/5" : "text-white hover:bg-white/10"
            }`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
    {/* Rendered outside <header>: its backdrop-filter would otherwise trap the fixed panel. */}
    <MobileNav open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </>
  );
}
