import Link from "next/link";
import { Logo } from "@/components/logo";

const groups = [
  {
    title: "Explore",
    links: [
      ["Experiences", "/experiences"],
      ["How it works", "/#how-it-works"],
      ["Our approach", "/#showcase"],
    ],
  },
  {
    title: "For organizations",
    links: [
      ["Familiar Studio", "/#studio-preview"],
      ["Create an experience", "/#organizations"],
    ],
  },
  {
    title: "On your terms",
    links: [
      ["Sensory settings", "/#sensory-control"],
      ["Captions & replay", "/#sensory-control"],
      ["Back to the top", "#top"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden">
      <div className="mx-auto w-[min(calc(100%_-_48px),1200px)]">
        <div className="grid justify-items-center gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">
          <div className="flex max-w-[280px] flex-col">
            <Link href="/#top" className="inline-flex items-center gap-2 text-foreground">
              <Logo size={32} />
              <span className="text-xl font-semibold tracking-tight">Familiar</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-on-surface-variant">
              A little more context for the places and moments ahead.
            </p>
            <p className="mt-5 font-mono text-xs font-medium text-secondary">
              Powered by Sarvam AI
            </p>
          </div>
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title} className="flex flex-col gap-3">
              <h3 className="mb-1 font-mono text-xs font-medium text-primary">
                {group.title}
              </h3>
              {group.links.map(([label, href]) => (
                <Link
                  key={`${label}-${href}`}
                  href={href}
                  className="text-sm text-gray-600 transition-colors hover:text-primary"
                >
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="-mb-[2.5vw] mt-10 animate-wordmark-drift select-none overflow-hidden whitespace-nowrap bg-[linear-gradient(90deg,#91ad94_0%,#afc4b0_25%,#91ad94_50%,#afc4b0_75%,#91ad94_100%)] bg-[length:200%_100%] bg-clip-text text-center text-[clamp(7rem,23vw,22rem)] font-semibold leading-[.72] tracking-[-.095em] text-transparent motion-reduce:animate-none"
        >
          Familiar
        </div>
      </div>
    </footer>
  );
}
