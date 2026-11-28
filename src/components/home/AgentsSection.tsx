import { CommandLine } from "@/components/code";
import { Section } from "@/components/layout";
import { AGENT_TRAITS, INSTALL_OPTIONS } from "@/constants";

const SKILL_OPTION = INSTALL_OPTIONS.find((option) => option.id === "skill");

export function AgentsSection() {
  return (
    <Section
      id="agents"
      eyebrow="AI agents"
      title="Made for coding agents"
      description="Add the skill and Claude Code, Codex or any agent with a shell uses goog for every Workspace task."
    >
      {SKILL_OPTION && (
        <CommandLine
          command={SKILL_OPTION.command}
          className="mx-auto mb-10 max-w-md"
        />
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {AGENT_TRAITS.map((trait) => (
          <div
            key={trait.title}
            className="flex flex-col rounded-2xl bg-white p-6 shadow-card"
          >
            <h3 className="font-extrabold text-lg">{trait.title}</h3>
            <p className="mt-1.5 flex-1 text-muted-foreground">{trait.body}</p>
            <code className="mt-4 truncate rounded-lg bg-terminal px-3 py-2 font-mono text-terminal-text text-xs">
              {trait.example}
            </code>
          </div>
        ))}
      </div>
    </Section>
  );
}
