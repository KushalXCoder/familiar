import { Play } from "lucide-react";

export function HeroVideoFrame() {
  return (
    <div
      aria-label="Video preview placeholder"
      className="relative mt-[72px] grid aspect-[16/8.25] w-full max-w-[1560px] place-items-center overflow-hidden rounded-[18px] border border-outline-variant bg-sage-surface max-[700px]:mt-[42px] max-[700px]:aspect-[4/3] max-[700px]:rounded-[14px]"
      role="img"
    >
      <span className="sr-only">Video preview coming soon.</span>
      <span aria-hidden="true" className="grid size-16 place-items-center rounded-full border border-primary/20 bg-white/70 text-primary">
        <Play className="ml-1 size-6 fill-current" />
      </span>
    </div>
  );
}
