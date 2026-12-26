import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Experience } from "./experience-data";

export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Link
      href={`/experiences/${experience.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant/75 bg-background transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <div className="relative aspect-[1.52] overflow-hidden bg-secondary-container">
        {/* Remote photography keeps the experience library visually grounded in real settings. */}
        <Image
          src={experience.image}
          alt={experience.imageAlt}
          loading="lazy"
          fill
          unoptimized
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.11em] text-secondary sm:text-xs">
          <span>{experience.category}</span>
          <span className="shrink-0 normal-case tracking-normal">{experience.duration} min</span>
        </div>
        <div className="mt-2 flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold leading-snug tracking-[-0.025em] sm:text-lg">
            {experience.title}
          </h3>
          <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-secondary opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <p className="mt-1.5 text-sm leading-5 text-on-surface-variant">
          {experience.description}
        </p>
        <div className="mt-4 border-t border-outline-variant/60 pt-3 font-mono text-[10px] leading-4 text-secondary sm:text-[11px]">
          <span aria-hidden="true">文</span> {experience.languages.join(" · ")}
        </div>
      </div>
    </Link>
  );
}
