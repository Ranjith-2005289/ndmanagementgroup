"use client";

import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef } from "react";
import { companyNav, mainNav, siteConfig } from "@/config/site";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { isActivePath } from "@/lib/nav";

type MobileNavProps = { open: boolean; onClose: () => void; pathname: string };

const extraLinks = companyNav.filter(
  (item) => !mainNav.some((main) => main.href === item.href) && item.href !== "/about",
);

export function MobileNav({ open, onClose, pathname }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panel) return;
      // Keep keyboard focus inside the open menu.
      const focusable = panel.querySelectorAll<HTMLElement>("a, button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && onClose();

    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto border-t border-line bg-white lg:hidden"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-xl flex-col px-5 py-6 sm:px-8">
            <ul className="divide-y divide-line">
              {[...mainNav, ...extraLinks].map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between py-4 font-display text-lg font-semibold ${
                        active ? "text-accent-700" : "text-navy-900"
                      }`}
                    >
                      {item.label}
                      <Icon name="chevronRight" size={18} className="text-muted" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/contact" onClick={onClose} className={`${buttonClass("primary", "lg")} mt-8`}>
              Get in Touch
            </Link>
            <div className="mt-8 space-y-3 text-sm text-muted">
              <a href={`tel:${siteConfig.contact.phoneE164}`} className="flex items-center gap-3 hover:text-navy-900">
                <Icon name="phone" size={18} className="text-blue-600" />
                {siteConfig.contact.phoneDisplay}
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 hover:text-navy-900">
                <Icon name="mail" size={18} className="text-blue-600" />
                {siteConfig.contact.email}
              </a>
            </div>
          </nav>
        </m.div>
      )}
    </AnimatePresence>
  );
}
