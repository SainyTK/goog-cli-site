import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SkyBackdrop } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";
import { LATEST_RELEASE, RELEASE_NOTES_PATH } from "@/constants";
import { cn } from "@/lib/utils";
import { releasePath } from "@/utils";
import { InstallCard } from "./InstallCard";

export function Hero() {
  return (
    <section
      id="top"
      className="relative -mt-16 overflow-hidden bg-linear-to-b from-sky-top via-sky-mid to-sky-low pt-28"
    >
      <SkyBackdrop />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        <Link
          href={releasePath(RELEASE_NOTES_PATH, LATEST_RELEASE.version)}
          className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/70 py-1 pr-3 pl-1 font-bold text-foreground/80 text-xs shadow-clay-sm backdrop-blur transition-colors hover:bg-white"
        >
          <span className="rounded-full bg-primary px-2 py-0.5 text-white">
            {LATEST_RELEASE.version}
          </span>
          {LATEST_RELEASE.title}
          <ArrowRight className="size-3.5" />
        </Link>
        <h1 className="text-balance font-black text-4xl text-foreground tracking-tight sm:text-6xl">
          Google Workspace from your terminal
        </h1>
        <p className="mt-5 max-w-2xl text-pretty font-semibold text-foreground/75 text-lg sm:text-xl">
          Drive, Docs, Sheets, Slides, Calendar and Gmail across every Google
          account you use. Built for power users and AI agents.
        </p>
        <div className="mt-8 w-full max-w-xl">
          <InstallCard />
        </div>
        <div className="mt-6 flex gap-3">
          <a
            href="#demos"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-full px-6 font-bold shadow-clay-sm",
            )}
          >
            See it work
          </a>
          <a
            href="#accounts"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 rounded-full border-white bg-white/70 px-6 font-bold shadow-clay-sm",
            )}
          >
            Multiple accounts
          </a>
        </div>
      </div>
      <div className="relative mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
        <Image
          src="/goog-cli-wallpaper.webp"
          alt="The goog terminal logo floating among Gmail, Docs, Drive, Sheets and Slides icons, with a robot and a friendly character typing on laptops"
          width={2172}
          height={724}
          priority
          className="mx-auto h-auto w-full min-w-[900px] max-w-[1500px] translate-x-[calc(50vw-50%)] sm:min-w-0 sm:translate-x-0"
        />
      </div>
    </section>
  );
}
