"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  Headphones,
  MapPin,
  Pause,
  Play,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const choices = [
  { title: "I need a quieter space", detail: "There’s a calm corner nearby." },
  { title: "What happens next?", detail: "A team member will guide you." },
];

const eyebrow = "font-mono text-[11px] font-medium leading-[1.5] tracking-[.07em] text-primary";
const pill = "rounded-sm bg-surface-container px-2 py-[5px] font-mono text-[10px] text-secondary";

export function ExperiencePlayer() {
  const [playing, setPlaying] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);

  return (
    <div
      aria-label="Interactive experience preview"
      className="w-full max-w-[530px] justify-self-end overflow-hidden rounded-2xl border border-outline-variant bg-white shadow-[0_12px_32px_-8px_rgb(28_28_25_/_8%)]"
    >
      <div className="flex items-center justify-between gap-4 px-6 py-5">
        <div>
          <p className={eyebrow}>A GENTLE PREVIEW</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight">A visit to the dentist</h2>
        </div>
        <span className={pill}>SCENE 02 / 06</span>
      </div>
      <div className="relative h-[230px] overflow-hidden bg-[linear-gradient(110deg,#dfe9dd_0_49%,#eee7dc_49%)] before:absolute before:inset-x-0 before:bottom-0 before:h-[40%] before:bg-[#ded4c5] before:content-[''] max-[700px]:h-[205px]">
        <div className="absolute left-[30px] top-[22px] h-32 w-40 border-[9px] border-[#fffdf9] bg-gradient-to-br from-[#bad3ca] to-[#e2ece2] shadow-[2px_5px_14px_#5d65551c] max-[700px]:left-5 max-[700px]:w-[135px]">
          <div className="absolute inset-y-0 left-0 w-1/2 border-r-4 border-[#fffdf9]" />
          <div className="absolute bottom-[-2px] left-[18px] z-[1] flex h-[51px] items-end gap-[3px]">
            <span className="h-[35px] w-2 rotate-[-20deg] rounded-[90%_0_90%_0] bg-[#5b785b]" />
            <span className="h-11 w-2 rotate-[15deg] rounded-[90%_0_90%_0] bg-[#5b785b]" />
            <span className="h-[29px] w-2 rotate-[35deg] rounded-[90%_0_90%_0] bg-[#5b785b]" />
          </div>
        </div>
        <div className="absolute right-[38px] top-[25px] h-[185px] w-[86px] rounded-t-[50px] border-[7px] border-b-0 border-[#f8f4ed] bg-[#a6b9a6] shadow-[inset_7px_0_#93a893] max-[700px]:right-6">
          <span className="absolute left-[15px] top-[46px] font-mono text-[9px] text-[#415648]">Room 2</span>
        </div>
        <div className="absolute bottom-[43px] right-[145px] h-[43px] w-[82px] rotate-[-7deg] rounded-[22px_22px_7px_7px] bg-[#668378] after:absolute after:bottom-[-25px] after:left-9 after:h-[30px] after:w-[5px] after:bg-[#5f6d62] after:content-[''] max-[700px]:right-[110px]">
          <div className="absolute -top-[30px] left-[18px] h-[39px] w-[49px] rounded-[18px_18px_5px_5px] bg-[#79968a]" />
        </div>
        <div className="absolute bottom-7 right-[135px] h-[6px] w-[104px] rounded bg-[#8a6c54] after:absolute after:right-[9px] after:top-0 after:h-[25px] after:w-1 after:bg-[#8a6c54] after:content-[''] max-[700px]:right-[105px]" />
        <span className="absolute bottom-[14px] left-[18px] inline-flex items-center gap-[5px] rounded-md border border-white/65 bg-[#fffdf4e8] px-[9px] py-1.5 text-[10px] font-semibold text-on-surface-variant">
          <MapPin className="size-3.5" /> Oakwood Dental Clinic
        </span>
      </div>
      <div className="px-6 py-5 max-[700px]:px-[18px]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span className="grid size-[26px] place-items-center rounded-md bg-sage-surface text-primary">
              <Volume2 className="size-4" />
            </span>
            At the waiting room
          </span>
          <span className={pill}>00:18 / 00:42</span>
        </div>
        <p className="mt-3 text-sm leading-6 text-on-surface-variant">
          “You can take a seat wherever you feel comfortable. Priya will let you know when it’s time.”
        </p>
        <div className="mt-4 flex items-center gap-3">
          <Button
            size="icon"
            aria-label={playing ? "Pause narration" : "Play narration"}
            aria-pressed={playing}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 fill-current" />}
          </Button>
          <div className="h-1 flex-1 rounded-full bg-[#e5e2dd]">
            <div className={`h-1 rounded-full bg-primary transition-all ${playing ? "w-1/2" : "w-1/3"}`} />
          </div>
          <Volume2 className="size-4 text-on-surface-variant" />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-[5px] rounded-sm bg-low px-2 py-1.5 text-[10px] text-on-surface-variant"><Headphones className="size-3.5" />Captions on</span>
          <span className="inline-flex items-center gap-[5px] rounded-sm bg-low px-2 py-1.5 text-[10px] text-on-surface-variant"><Clock3 className="size-3.5" />Go at your pace</span>
        </div>
        <div className="mt-5 border-t border-outline-variant pt-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-on-surface-variant">WHAT WOULD YOU LIKE TO KNOW?</span>
            <span className="font-mono text-xs text-secondary">CHOOSE A PATH</span>
          </div>
          <div className="space-y-2">
            {choices.map((item, index) => (
              <button
                type="button"
                key={item.title}
                aria-pressed={choice === index}
                onClick={() => setChoice(index)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${choice === index ? "border-primary bg-sage-surface" : "border-[#e5e2dd] bg-white hover:border-primary hover:bg-sage-surface"}`}
              >
                <span>
                  <span className="block text-sm font-semibold">{item.title}</span>
                  <span className="mt-0.5 block text-xs text-on-surface-variant">
                    {choice === index
                      ? index === 0
                        ? "Of course. There’s a quiet alcove around the corner with softer lighting."
                        : "You can take a seat for a few minutes, then the hygienist will explain each tool."
                      : item.detail}
                  </span>
                </span>
                {choice === index ? <Check className="size-4 shrink-0 text-primary" /> : <ChevronRight className="size-4 shrink-0 text-on-surface-variant" />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between bg-low px-[22px] py-[11px] text-[11px] text-on-surface-variant">
        <span className="flex items-center gap-2"><span className="size-[7px] rounded-full bg-[#6e8b6d]" />A preview you can pause anytime</span>
        <a href="#showcase" aria-label="Learn more about previews"><ArrowRight className="size-4" /></a>
      </div>
    </div>
  );
}
