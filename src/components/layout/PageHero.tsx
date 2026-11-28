import { SkyBackdrop } from "@/components/brand";

type PageHeroProps = {
  eyebrow?: React.ReactNode;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="relative -mt-16 overflow-hidden bg-linear-to-b from-sky-top via-sky-mid to-sky-low pt-32 pb-16">
      <SkyBackdrop />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        {eyebrow && <div className="mb-5">{eyebrow}</div>}
        <h1 className="text-balance font-black text-4xl tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-pretty font-semibold text-foreground/75 text-lg">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
