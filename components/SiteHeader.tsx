"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/lib/site";
import AppointmentButton from "./AppointmentButton";
import Crest from "./Crest";
import PhoneLink from "./PhoneLink";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (href: string) =>
    `inline-flex min-h-11 items-center rounded px-2 py-2 text-dark-text hover:underline underline-offset-4 ${
      pathname === href ? "font-semibold underline decoration-accent decoration-2" : ""
    }`;

  return (
    <header className="on-dark border-b border-accent bg-dark text-dark-text">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-3 font-heading text-lg font-bold text-dark-text sm:text-xl"
        >
          <Crest size={56} preload className="h-14 w-14 shrink-0" />
          Valor Horses for Heroes
        </Link>

        <div className="hidden items-center gap-6 xl:flex">
          <PhoneLink onDark className="whitespace-nowrap" />
          <AppointmentButton variant="accent" className="whitespace-nowrap" />
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-dark-muted px-3 font-semibold text-dark-text xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {open ? (
              <path d="M4 4l12 12M16 4L4 16" />
            ) : (
              <path d="M3 5h14M3 10h14M3 15h14" />
            )}
          </svg>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav aria-label="Primary" className="hidden border-t border-dark-muted/30 xl:block">
        <ul className="mx-auto flex max-w-7xl items-center gap-2 px-2 py-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`${linkClass(item.href)} whitespace-nowrap`}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="ml-auto">
            <Link
              href="/in-memoriam"
              className={`${linkClass("/in-memoriam")} whitespace-nowrap`}
              aria-current={pathname === "/in-memoriam" ? "page" : undefined}
            >
              In Memoriam
            </Link>
          </li>
        </ul>
      </nav>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="border-t border-dark-muted/40 px-4 pb-6 pt-2 xl:hidden"
      >
        <nav aria-label="Primary mobile">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${linkClass(item.href)} w-full text-lg`}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/in-memoriam"
                className={`${linkClass("/in-memoriam")} w-full text-lg`}
                onClick={() => setOpen(false)}
                aria-current={pathname === "/in-memoriam" ? "page" : undefined}
              >
                In Memoriam
              </Link>
            </li>
          </ul>
        </nav>
        <div className="mt-4 flex flex-col items-start gap-3">
          <AppointmentButton variant="accent" />
          <PhoneLink onDark />
        </div>
      </div>
    </header>
  );
}
