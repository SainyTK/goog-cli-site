import { AppIcon } from "@/components/brand";
import { Section } from "@/components/layout";
import { WORKSPACE_APPS } from "@/constants";

export function AppsSection() {
  return (
    <Section
      id="apps"
      eyebrow="Coverage"
      title="Six apps, one CLI"
      description="High-level commands for everyday work, with a raw API path when you need the last mile."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WORKSPACE_APPS.map((app) => (
          <div
            key={app.id}
            className="group rounded-2xl bg-white p-6 shadow-card transition-transform hover:-translate-y-1"
          >
            <AppIcon
              app={app.id}
              size="lg"
              className="transition-transform group-hover:-rotate-6"
            />
            <h3 className="mt-5 font-extrabold text-xl">{app.name}</h3>
            <p className="mt-1.5 text-muted-foreground">{app.summary}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
