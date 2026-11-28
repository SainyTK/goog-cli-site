import { DemoPlayer } from "@/components/demo";
import { Section } from "@/components/layout";
import { ACCOUNT_HIGHLIGHTS, MULTI_ACCOUNT_DEMO } from "@/constants";

export function AccountsSection() {
  return (
    <Section
      id="accounts"
      eyebrow="Multiple accounts"
      title="Every account, one login each"
      description="Work, client and personal accounts side by side. Point goog at any file and it finds the account that can open it."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {ACCOUNT_HIGHLIGHTS.map((highlight, index) => (
          <div
            key={highlight.title}
            className="rounded-2xl bg-white p-5 shadow-card"
          >
            <span className="mb-3 flex size-8 items-center justify-center rounded-full bg-secondary font-black text-primary text-sm">
              {index + 1}
            </span>
            <h3 className="font-extrabold text-lg">{highlight.title}</h3>
            <p className="mt-1 text-muted-foreground">{highlight.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-3xl bg-linear-to-b from-sky-mid/60 to-sky-low p-3 shadow-card sm:p-5">
        <DemoPlayer script={MULTI_ACCOUNT_DEMO} showAccounts />
      </div>
    </Section>
  );
}
