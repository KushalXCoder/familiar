"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/logo";

const links = [
  ["Explore experiences", "#experiences"],
  ["How it works", "#how-it-works"],
  ["For organizations", "#organizations"],
];

function Brand() {
  return (
    <a
      href="#top"
      className="flex items-center gap-2 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <Logo className="shrink-0" />
      <span className="text-lg font-semibold tracking-tight">Familiar</span>
    </a>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 2);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,backdrop-filter] duration-300 ${scrolled ? "bg-background/90 backdrop-blur-md" : "bg-transparent backdrop-blur-none"}`}
    >
      <div className="container max-w-7xl mx-auto flex h-20 items-center justify-between gap-6">
        <Brand />
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {links.map(([label, href]) => (
            <a className="text-sm font-semibold text-on-surface-variant transition-colors hover:text-foreground" key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            className={`${buttonVariants()} hidden sm:inline-flex`}
            href="#studio-preview"
          >
            Create an experience
          </a>
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="flex flex-col gap-4 bg-low px-6 py-5 md:hidden"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              className="font-medium"
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            className={buttonVariants()}
            href="#studio-preview"
            onClick={() => setOpen(false)}
          >
            Create an experience
          </a>
        </nav>
      )}
    </header>
  );
}
