import {
  ArrowRight,
  AudioLines,
  Check,
  ChevronRight,
  Clock3,
  Headphones,
  Languages,
  MapPin,
  MessageCircle,
  Play,
  Volume2,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { Logo } from "@/components/logo";
import { HeroVideoFrame } from "@/components/hero-video-frame";
import { CreatorNote } from "@/components/creator-note";

const experiences = [
  {
    category: "HEALTHCARE",
    title: "A visit to the dentist",
    description:
      "Know what to expect, from the waiting room to the last goodbye.",
    place: "Oakwood Dental Clinic",
    tone: "sage",
  },
  {
    category: "TRAVEL",
    title: "Your first airport journey",
    description: "Walk through check-in, security, and finding your gate.",
    place: "Bengaluru International Airport",
    tone: "clay",
  },
  {
    category: "EVERYDAY",
    title: "Trying a new café",
    description:
      "Get comfortable with the sounds, choices, and little moments.",
    place: "Sunday Coffee House",
    tone: "sand",
  },
];

const steps = [
  [
    "01",
    "Choose a place",
    "Find an experience that feels right for where you’re going.",
  ],
  [
    "02",
    "Explore each moment",
    "Move through a gentle, step-by-step preview at your own pace.",
  ],
  [
    "03",
    "Feel more prepared",
    "Arrive with a clearer picture of what’s ahead.",
  ],
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-background">
      <SiteHeader />
      <main className="relative z-10">
        <section className="py-[60px] pb-[88px]">
          <div className="mx-auto flex w-[min(calc(100%-48px),1560px)] flex-col items-center text-center">
            <h1 className="max-w-[920px] text-balance text-[clamp(48px,5.1vw,68px)] font-semibold leading-[1.04] tracking-[-0.055em]">
              <span className="block">Know what to expect.</span>
              <span className="mt-0.5 block text-[1.06em] font-semibold tracking-[-0.02em]">
                Feel ready to go.
              </span>
            </h1>
            <p className="mt-6 max-w-[680px] text-pretty text-lg leading-[1.6] text-on-surface-variant">
              Explore new places and conversations, then get familiar with the
              experience before it happens. In your language, at your own pace,
              with room to pause and look around.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a className={buttonVariants({ size: "lg" })} href="#experiences">
                Explore an experience <ArrowRight className="ml-2 size-4" />
              </a>
              <a
                className={buttonVariants({ size: "lg", variant: "outline" })}
                href="#studio-preview"
              >
                Create your own
              </a>
            </div>
            <HeroVideoFrame />
          </div>
        </section>

        <section id="experiences" className="bg-low">
          <div className="mx-auto w-[min(calc(100%-48px),1200px)] py-24 lg:py-28">
            <div className="flex items-end justify-between gap-8 max-[700px]:flex-col max-[700px]:items-start max-[700px]:gap-3.5">
              <div className="max-w-[620px] space-y-2">
                <h2 className="mt-2 text-balance text-[clamp(30px,3.2vw,40px)] font-semibold leading-[1.16] tracking-[-.04em]">
                  Explore a little before you go.
                </h2>
                <p className=" max-w-md text-[15px] leading-[1.7] text-on-surface-variant">
                  Get to know the people, spaces, and small details that can
                  make a new experience feel more familiar.
                </p>
              </div>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {experiences.map((item) => (
                <article
                  key={item.title}
                  className="group overflow-hidden rounded-xl border border-outline-variant bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_12px_24px_-12px_rgb(28_28_25_/_20%)]"
                >
                  <div
                    className={`relative h-[190px] overflow-hidden ${item.tone === "sage" ? "bg-gradient-to-br from-[#dce9df] to-[#aabca8]" : item.tone === "clay" ? "bg-gradient-to-br from-[#e9d9c8] to-[#c39e7f]" : "bg-gradient-to-br from-[#ebe5d8] to-[#c9b99d]"}`}
                  >
                    <div className="absolute right-7 top-[22px] size-[38px] rounded-full bg-[#f3e3be]" />
                    <div
                      className={`absolute -bottom-5 left-1/2 h-[170px] w-[130px] -translate-x-1/2 rounded-t-[70px] border-x-[10px] border-t-[10px] border-[#f6f3ee] ${item.tone === "sage" ? "bg-[#91a693]" : item.tone === "clay" ? "bg-[#9b7561]" : "bg-[#a7987b]"}`}
                    >
                      <div
                        className={`absolute inset-x-5 bottom-0 top-[34px] rounded-t-[60px] ${item.tone === "sage" ? "bg-[#547363]" : item.tone === "clay" ? "bg-[#755b4c]" : "bg-[#796d59]"}`}
                      />
                    </div>
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-[5px] rounded-[5px] border border-white/70 bg-[#fcf9f4eb] px-2 py-1.5 text-[10px]">
                      <MapPin className="size-3.5" />
                      {item.place}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[11px] font-medium leading-[1.5] tracking-[.07em] text-primary">
                      {item.category}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 min-h-12 text-sm leading-6 text-on-surface-variant">
                      {item.description}
                    </p>
                    <a
                      className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-primary"
                      href="#showcase"
                    >
                      Take a look <ChevronRight className="size-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-9 flex justify-center">
              <a
                className={buttonVariants({ variant: "outline" })}
                href="#showcase"
              >
                See all experiences <ArrowRight className="ml-2 size-4" />
              </a>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="mx-auto w-[min(calc(100%-48px),1200px)] py-24 lg:py-28"
        >
          <div className="max-w-2xl">
            <h2 className="mt-3 text-balance text-[clamp(30px,3.2vw,40px)] font-semibold leading-[1.16] tracking-[-.04em]">
              A calmer way to get ready.
            </h2>
            <p className="mt-1 text-[15px] text-lg leading-7 text-on-surface-variant">
              No pressure to rush. Just a chance to see what’s coming, one
              moment at a time.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map(([number, title, body], index) => (
              <div key={number} className="step">
                <span className="font-mono text-[13px] text-primary">
                  {number}
                </span>
                <div className="relative mt-[14px] h-px bg-outline-variant">
                  <span
                    className={`absolute -top-0.5 left-0 block h-[5px] rounded-[3px] bg-primary ${index === 2 ? "w-0" : "w-full"}`}
                  />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="showcase" className="bg-primary text-white">
          <div className="mx-auto grid w-[min(calc(100%-48px),1200px)] items-center gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
            <div>
              <p className="font-mono text-[11px] font-medium leading-[1.5] tracking-[.07em] text-[#CFE8D9]">
                A preview that meets you where you are
              </p>
              <h2 className="mt-4 text-balance text-[clamp(30px,3.2vw,40px)] font-semibold leading-[1.16] tracking-[-.04em] text-white">
                See the moment. Find your footing.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/75">
                Explore real places with clear scenes, gentle narration, and
                useful details. Take your time and revisit anything you need.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-white/90">
                <li className="flex gap-3">
                  <Check className="size-5 text-[#CFE8D9]" />
                  Pause and replay whenever you like
                </li>
                <li className="flex gap-3">
                  <Check className="size-5 text-[#CFE8D9]" />
                  Choose the language that feels comfortable
                </li>
                <li className="flex gap-3">
                  <Check className="size-5 text-[#CFE8D9]" />
                  Know what to expect, including changes
                </li>
              </ul>
            </div>
            <div className="max-w-[590px] justify-self-end overflow-hidden rounded-2xl border border-outline-variant bg-white text-foreground shadow-[0_12px_32px_-8px_rgb(28_28_25_/_8%)]">
              <div className="flex items-center justify-between gap-4 px-[22px] py-[19px]">
                <div>
                  <span className="font-mono text-[11px] font-medium leading-[1.5] tracking-[.07em] text-primary">
                    YOUR JOURNEY
                  </span>
                  <h3 className="mt-1 text-xl font-semibold">At the airport</h3>
                </div>
                <span className="rounded-sm bg-surface-container px-2 py-[5px] font-mono text-[10px] text-secondary">
                  SCENE 02 / 06
                </span>
              </div>
              <div className="relative h-[250px] overflow-hidden bg-[linear-gradient(#d8e4df_0_64%,#ded5c6_64%)]">
                <div className="absolute inset-[18px_20px_40px] overflow-hidden border-[8px] border-[#f8f7f0] bg-[linear-gradient(115deg,#bad4d0,#e2e9df)]">
                  <div className="absolute right-10 top-5 size-[38px] rounded-full bg-[#f3dfae]" />
                  <div className="absolute left-[17%] top-[74px] h-[5px] w-[68%] rotate-[-7deg] bg-[#869b91] after:absolute after:-left-[46%] after:-top-[25px] after:h-[53px] after:w-2 after:rotate-[22deg] after:bg-[#869b91] after:content-['']" />
                </div>
                <div className="absolute left-[34px] top-[26px] flex flex-col rounded bg-primary px-[13px] py-2 text-xl font-semibold text-white">
                  B12{" "}
                  <span className="font-mono text-[8px] font-normal">
                    GATES
                  </span>
                </div>
                <div className="absolute bottom-[21px] right-[24%] h-[67px] w-[27px] rounded-[14px_14px_4px_4px] bg-[#8a6a5a] before:absolute before:-top-[17px] before:left-[5px] before:size-[19px] before:rounded-full before:bg-[#c88f6f] before:content-['']" />
              </div>
              <div className="px-[22px] pb-[22px] pt-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <AudioLines className="size-4 text-primary" />
                    At the gate
                  </span>
                  <span className="rounded-sm bg-surface-container px-2 py-[5px] font-mono text-[10px] text-secondary">
                    00:18 / 00:42
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                  Your boarding pass is all set. Gate B12 is just down this
                  walkway on the left. Take your time getting there.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Button size="icon" aria-label="Play narration">
                    <Play className="size-4 fill-current" />
                  </Button>
                  <div className="h-1 flex-1 rounded-full bg-[#E5E2DD]">
                    <div className="h-1 w-2/5 rounded-full bg-primary" />
                  </div>
                  <Volume2 className="size-4 text-on-surface-variant" />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-[5px] rounded-sm bg-low px-2 py-1.5 text-[10px] text-on-surface-variant">
                    <Languages className="size-3.5" />
                    English
                  </span>
                  <span className="inline-flex items-center gap-[5px] rounded-sm bg-low px-2 py-1.5 text-[10px] text-on-surface-variant">
                    <Clock3 className="size-3.5" />
                    Go at your pace
                  </span>
                  <span className="inline-flex items-center gap-[5px] rounded-sm bg-low px-2 py-1.5 text-[10px] text-on-surface-variant">
                    <Headphones className="size-3.5" />
                    Captions on
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="organizations"
          className="mx-auto grid w-[min(calc(100%-48px),1200px)] gap-12 py-24 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-28"
        >
          <div>
            <p className="font-mono text-[11px] font-medium leading-[1.5] tracking-[.07em] text-primary">
              For the people who welcome us
            </p>
            <h2 className="mt-3 text-balance text-[clamp(30px,3.2vw,40px)] font-semibold leading-[1.16] tracking-[-.04em]">
              Make your space easier to understand.
            </h2>
            <p className="mt-5 text-base leading-7 text-on-surface-variant">
              Help visitors feel more prepared with a thoughtful, multilingual
              preview of your space. Familiar Studio turns your existing guides
              into step-by-step experiences.
            </p>
            <a className={`${buttonVariants()} mt-7`} href="#studio-preview">
              Explore Familiar Studio <ArrowRight className="ml-2 size-4" />
            </a>
          </div>
          <div
            id="studio-preview"
            className="overflow-hidden rounded-2xl border border-outline-variant bg-white shadow-[0_12px_32px_-8px_rgb(28_28_25_/_8%)]"
          >
            <div className="flex items-center justify-between gap-4 bg-white px-[22px] py-[19px]">
              <div className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-lg bg-sage-surface text-[21px] text-primary">
                  ✳
                </span>
                <span className="font-semibold">Familiar Studio</span>
              </div>
              <span className="rounded-sm bg-sage-surface px-[9px] py-1.5 text-[11px] text-primary">
                Ready to share
              </span>
            </div>
            <div className="space-y-4 p-5 sm:p-7">
              <div className="flex items-center gap-3 rounded-[10px] border border-outline-variant bg-low p-[13px]">
                <span className="text-xl">▤</span>
                <div>
                  <p className="text-sm font-semibold">
                    Outpatient_Arrival_Guide.pdf
                  </p>
                  <p className="mt-1 text-xs text-on-surface-variant">
                    Converted into 5 interactive scenes
                  </p>
                </div>
                <span className="ml-auto font-mono text-xs text-secondary">
                  5 languages
                </span>
              </div>
              <div className="rounded-[10px] border border-primary bg-sage-surface p-[14px]">
                <p className="font-mono text-[11px] font-medium leading-[1.5] tracking-[.07em] text-primary">
                  SCENE 01 · MAIN ENTRANCE & QUIET CHECK-IN
                </p>
                <p className="mt-2 text-sm leading-6">
                  “Welcome to St. Jude Outpatient Clinic. You can check in at
                  the kiosk or speak with Priya at the desk.”
                </p>
              </div>
              <div className="rounded-[10px] border border-outline-variant p-[14px]">
                <p className="font-mono text-[11px] font-medium leading-[1.5] tracking-[.07em] text-primary">
                  SCENE 02 · WAITING LOUNGE SENSORY NOTES
                </p>
                <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                  “The waiting area has natural daylight and soft seating. Ask
                  staff for our low-stimulation room anytime.”
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                <span className="font-mono text-xs">
                  familiar.app/oakwood-clinic
                </span>
                <Button variant="outline" size="sm">
                  Copy visitor link
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="sensory-control" className="bg-low">
          <div className="mx-auto grid w-[min(calc(100%-48px),1200px)] gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:py-24">
            <div>
              <p className="font-mono text-[11px] font-medium leading-[1.5] tracking-[.07em] text-primary">
                Sensory & pace control
              </p>
              <h2 className="mt-3 text-balance text-[clamp(30px,3.2vw,40px)] font-semibold leading-[1.16] tracking-[-.04em]">
                Designed around you.
              </h2>
              <p className="mt-4 text-base leading-7 text-on-surface-variant">
                Every person experiences a space differently. You stay in
                control of how fast, how quiet, and in what language you
                explore—with zero surprises.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-[30px] rounded-2xl border border-outline-variant bg-white p-7 max-[700px]:grid-cols-1 max-[700px]:p-[22px]">
              <div>
                <span className="text-[15px] font-semibold">
                  Speaking speed
                </span>
                <div className="mt-3 flex gap-2">
                  <span className="inline-flex items-center rounded-[5px] border border-outline-variant px-[9px] py-1.5 font-mono text-[11px]">
                    0.75x
                  </span>
                  <span className="inline-flex items-center rounded-[5px] border border-primary bg-primary px-[9px] py-1.5 font-mono text-[11px] text-white">
                    0.85x
                  </span>
                  <span className="inline-flex items-center rounded-[5px] border border-outline-variant px-[9px] py-1.5 font-mono text-[11px]">
                    1.0x
                  </span>
                </div>
              </div>
              <div>
                <span className="text-[15px] font-semibold">Voice style</span>
                <div className="mt-3 flex gap-2">
                  <span className="inline-flex items-center rounded bg-sage-surface px-[9px] py-1.5 text-[11px]">
                    Neutral & steady
                  </span>
                  <span className="inline-flex items-center rounded bg-low px-[9px] py-1.5 text-[11px] text-on-surface-variant">
                    Expressive
                  </span>
                </div>
              </div>
              <div>
                <span className="text-[15px] font-semibold">
                  Background audio
                </span>
                <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                  Keep it completely quiet, or preview soft ambient room sounds
                  when you feel ready.
                </p>
              </div>
              <div>
                <span className="text-[15px] font-semibold">
                  Captions & replay
                </span>
                <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                  Always-on readable transcripts, with one-tap pause and replay
                  on every line.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* <section className="mx-auto flex w-[min(calc(100%-48px),1200px)] flex-col items-center gap-7 py-24 text-center lg:py-28">
          <Logo size={40} />
          <h2 className="max-w-4xl text-balance text-[clamp(42px,5.1vw,64px)] font-semibold leading-[1.06] tracking-[-.055em]">
            Tomorrow doesn’t have to feel{" "}
            <em className="font-display text-primary">unfamiliar.</em>
          </h2>
          <a className={buttonVariants({ size: "lg" })} href="#experiences">
            Explore your first experience <ArrowRight className="ml-2 size-4" />
          </a>
        </section> */}
      </main>
      <footer className="overflow-hidden">
        <div className="mx-auto w-[min(calc(100%-48px),1200px)]">
          <div className="grid justify-items-center gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">
            <div className="flex max-w-[280px] flex-col">
              <a
                href="#top"
                className="inline-flex items-center gap-2 text-foreground"
              >
                <Logo size={32} />
                <span className="text-xl font-semibold tracking-tight">
                  Familiar
                </span>
              </a>
              <p className="mt-4 text-sm leading-6 text-on-surface-variant">
                A little more context for the places and moments ahead.
              </p>
              <p className="mt-5 font-mono text-xs font-medium text-secondary">
                Powered by Sarvam AI
              </p>
            </div>
            <FooterGroup
              title="Explore"
              links={[
                ["Experiences", "#experiences"],
                ["How it works", "#how-it-works"],
                ["Our approach", "#showcase"],
              ]}
            />
            <FooterGroup
              title="For organizations"
              links={[
                ["Familiar Studio", "#studio-preview"],
                ["Create an experience", "#organizations"],
              ]}
            />
            <FooterGroup
              title="On your terms"
              links={[
                ["Sensory settings", "#sensory-control"],
                ["Captions & replay", "#sensory-control"],
                ["Back to the top", "#top"],
              ]}
            />
          </div>

          {/* <div className="flex flex-col gap-2 border-t border-outline-variant/60 py-5 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Familiar</span>
            <span>Made for moving through the world at your own pace.</span>
          </div> */}
          <div
            aria-hidden="true"
            className="-mb-[2.5vw] mt-10 animate-wordmark-drift select-none overflow-hidden whitespace-nowrap bg-[linear-gradient(90deg,#91ad94_0%,#afc4b0_25%,#91ad94_50%,#afc4b0_75%,#91ad94_100%)] bg-[length:200%_100%] bg-clip-text text-center text-[clamp(7rem,23vw,22rem)] font-semibold leading-[.72] tracking-[-.095em] text-transparent motion-reduce:animate-none"
          >
            Familiar
          </div>
        </div>
      </footer>
      <CreatorNote />
    </div>
  );
}

function FooterGroup({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <nav aria-label={title} className="flex flex-col gap-3">
      <h3 className="mb-1 font-mono text-xs font-medium text-primary">
        {title}
      </h3>
      {links.map(([label, href]) => (
        <a
          key={`${label}-${href}`}
          href={href}
          className="text-sm text-gray-600 transition-colors hover:text-primary"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
