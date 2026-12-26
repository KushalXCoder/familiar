"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ExperienceCard } from "./experience-card";
import { categories, experiences, type ExperienceCategory } from "./experience-data";

export function ExperienceLibrary() {
  const [category, setCategory] = useState<"All" | ExperienceCategory>("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return experiences.filter((experience) => {
      const inCategory = category === "All" || experience.category === category;
      const searchable = `${experience.title} ${experience.category} ${experience.description} ${experience.languages.join(" ")}`.toLocaleLowerCase();
      return inCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [category, query]);

  return (
    <>
      <section className="mx-auto w-[min(calc(100%_-_40px),1200px)] pb-4 pt-6 sm:w-[min(calc(100%_-_64px),1200px)] sm:pb-5 sm:pt-8">
        <h1 className="text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
          Find an experience
        </h1>
        <p className="mt-1.5 text-sm leading-5 text-on-surface-variant sm:text-base">
          Get familiar with a place or moment before it happens.
        </p>

        <div className="mt-4 max-w-[720px]">
          <label className="flex min-h-12 w-full items-center gap-3 rounded-md border border-outline-variant bg-background px-4 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/20">
            <Search aria-hidden="true" className="size-4 shrink-0 text-secondary" />
            <span className="sr-only">Search experiences</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search places, situations, or languages"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-on-surface-variant/75"
            />
          </label>

          <div id="experience-categories" className="mt-2.5 flex flex-wrap gap-2" aria-label="Filter experiences by category">
            {categories.map((item) => (
              <Button
                key={item}
                size="sm"
                variant={category === item ? "default" : "outline"}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className="min-h-9 px-3"
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section id="all-experiences" className="mx-auto w-[min(calc(100%_-_40px),1200px)] pb-14 sm:w-[min(calc(100%_-_64px),1200px)] sm:pb-16">
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.035em] sm:text-2xl">All experiences</h2>
          </div>
          <p className="pb-1 font-mono text-[10px] text-secondary sm:text-xs" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "experience" : "experiences"}
          </p>
        </div>
        {filtered.length ? (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {filtered.map((experience) => <ExperienceCard key={experience.id} experience={experience} />)}
          </div>
        ) : (
          <div className="rounded-xl border border-outline-variant bg-muted px-6 py-12 text-center">
            <h3 className="text-lg font-semibold">No experiences found</h3>
            <p className="mt-2 text-sm text-on-surface-variant">Try another search or choose a different category.</p>
            <Button className="mt-5" onClick={() => { setQuery(""); setCategory("All"); }}>Show all experiences</Button>
          </div>
        )}
      </section>

      <section className="mx-auto w-[min(calc(100%_-_40px),1200px)] pb-20 sm:w-[min(calc(100%_-_64px),1200px)] sm:pb-24">
        <div className="flex flex-col gap-6 rounded-xl border border-outline-variant/75 bg-muted p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-secondary sm:text-xs">Made for your situation</p>
            <h2 className="mt-2 text-xl font-semibold tracking-[-0.035em] sm:text-2xl">Can’t find what you’re looking for?</h2>
            <p className="mt-2 text-sm leading-6 text-on-surface-variant">
              Turn an appointment letter, venue guide, or upcoming conversation into a calm, personalized experience with Familiar Studio.
            </p>
          </div>
          <Link href="/#studio-preview" className={`${buttonVariants()} shrink-0`}>
            Create with Familiar Studio
          </Link>
        </div>
      </section>
    </>
  );
}
