import { GoogMark } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";
import { NAV_LINKS, REPO_URL, SITE_NAME } from "@/constants";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "./GitHubIcon";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-white/40 border-b bg-white/55 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <GoogMark className="h-7 w-auto" />
          <span className="font-extrabold text-xl tracking-tight">
            {SITE_NAME}
          </span>
        </a>
        <nav className="hidden flex-1 items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 font-semibold text-foreground/70 text-sm transition-colors hover:bg-white/70 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={REPO_URL}
          className={cn(
            buttonVariants({ size: "lg" }),
            "ml-auto rounded-full bg-foreground px-4 text-white hover:bg-foreground/85 md:ml-0",
          )}
        >
          <GitHubIcon className="size-4" />
          GitHub
        </a>
      </div>
    </header>
  );
}
