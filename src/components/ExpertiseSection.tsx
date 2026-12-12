import React from "react";
import {
  Bot,
  Database,
  FlaskConical,
  Layers,
  Radio,
  Server,
  Sparkles,
} from "lucide-react";
import { expertiseGroups, type ExpertiseGroup } from "@/data/portfolioData";

const iconMap: Record<ExpertiseGroup["iconKey"], React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  sparkles: Sparkles,
  bot: Bot,
  server: Server,
  database: Database,
  radio: Radio,
  flask: FlaskConical,
  layers: Layers,
};

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="border-b py-16 sm:py-22"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div
            className="font-mono text-xs font-semibold tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            02 / Expertise
          </div>
          <h2
            className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-primary)" }}
          >
            Engineering capabilities across the AI application lifecycle
          </h2>
          <p
            className="mt-3 text-base"
            style={{ color: "var(--text-muted)" }}
          >
            Seven interconnected capability areas spanning LLM orchestration,
            conversational channels, distributed Python backends, data pipelines,
            and operator UI tooling.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {expertiseGroups.map((group, index) => {
            const Icon = iconMap[group.iconKey];
            const desktopSpan =
              index < 3 ? "lg:col-span-4" : "lg:col-span-3";
            const tabletSpan = index === 6 ? "md:col-span-2" : "";

            return (
              <article
                key={group.id}
                className={`flex flex-col rounded-2xl border p-5 transition-colors hover:border-[var(--accent-border)] ${tabletSpan} ${desktopSpan}`}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--accent-border)",
                    }}
                  >
                    <Icon
                      className="h-4 w-4"
                      style={{ color: "var(--accent)" }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3
                    className="text-base font-semibold tracking-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {group.title}
                  </h3>
                </div>

                <p
                  className="mt-3 text-xs leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {group.summary}
                </p>

                <ul
                  className="mt-4 space-y-2 border-t pt-4 text-sm"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent)" }}
                        aria-hidden="true"
                      />
                      <span className="text-[13px] leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
