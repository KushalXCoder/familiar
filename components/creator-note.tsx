"use client";

import { Dialog } from "@base-ui/react/dialog";
import { NotebookPen, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function CreatorNote() {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label="Read a note from the creator"
        className={`${buttonVariants({ size: "icon" })} fixed bottom-6 right-6 z-40 size-12 rounded-full text-primary-foreground max-[480px]:bottom-4 max-[480px]:right-4`}
      >
        <NotebookPen aria-hidden="true" className="size-5" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#1c1c19]/45 backdrop-blur-[2px] transition-opacity duration-200 data-[closed]:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
          <Dialog.Popup className="relative my-auto w-full max-w-[560px] overflow-hidden rounded-[5px] bg-[#fffdf8] shadow-[0_28px_80px_-24px_rgb(28_28_25_/_40%)] transition-[opacity,transform] duration-200 data-[closed]:translate-y-2 data-[closed]:opacity-0">
            <div aria-hidden="true" className="h-2 bg-primary" />
            <div className="px-7 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-6">
              <div className="flex justify-between items-center gap-6">
                <Dialog.Title className="mt-2 font-display text-4xl leading-tight text-primary">
                  Familiar
                </Dialog.Title>
                <Dialog.Close
                  aria-label="Close creator note"
                  className={`${buttonVariants({ variant: "ghost", size: "icon" })} -mr-2 -mt-2 text-on-surface-variant`}
                >
                  <X aria-hidden="true" />
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">
                A note about why Familiar was made and who it is for.
              </Dialog.Description>

              <div className="mt-5 space-y-4 text-[15px] leading-7 text-on-surface-variant">
                <p>
                  A new place or experience can be a lot easier to approach when
                  you have a clearer idea of what to expect.
                </p>
                <p>
                  Familiar was made with autistic people and people with sensory
                  sensitivities in mind. It offers a calm way to preview the
                  people, steps, sounds, and choices that may be part of a visit
                  or a journey.
                </p>
                <p>
                  Explore in your own time, in a language that feels
                  comfortable. Pause, replay, or come back whenever you need.
                  And if you simply like having a little more context before you
                  go, Familiar is for you too.
                </p>
              </div>

              <div className="mt-7 border-t border-[#e3ddd2] pt-6">
                <p className="font-display text-xl text-primary">
                  With care,
                </p>
                <p className="text-sm text-[15px] text-foreground">
                  Kushal Rathod
                </p>
              </div>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
