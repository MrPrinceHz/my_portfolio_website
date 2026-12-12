"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Wrench,
} from "lucide-react";
import { engineeringHighlights } from "@/data/portfolioData";

interface HighlightsSectionProps {
  onSelectProject: (projectId: string) => void;
}

export function HighlightsSection({ onSelectProject }: HighlightsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "otp-safeguards": true,
  });

  const allExpanded = engineeringHighlights.every((h) => expandedIds[h.id]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const h of engineeringHighlights) next[h.id] = true;
      setExpandedIds(next);
    }
  };

  return (
    <section
      id="highlights"
      className="border-b py-16 sm:py-22"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div
              className="font-mono text-xs font-semibold tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              04 / Engineering Highlights
            </div>
            <h2
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Selected technical problems & system solutions
            </h2>
            <p
              className="mt-3 text-base"
              style={{ color: "var(--text-muted)" }}
            >
              Concise architectural case notes covering verification gates,
              token-boundary stream parsing, query optimization, state integrity,
              provider adapters, and SQL evaluation.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent-border)] sm:self-auto"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              color: "var(--text-primary)",
            }}
          >
            <span>{allExpanded ? "Collapse All" : "Expand All Details"}</span>
          </button>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {engineeringHighlights.map((item, idx) => {
            const isOpen = Boolean(expandedIds[item.id]);
            const panelId = `highlight-detail-${item.id}`;

            return (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border p-5 transition-colors hover:border-[var(--accent-border)]"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="font-mono text-[11px] font-semibold"
                        style={{ color: "var(--accent)" }}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="text-xs font-medium"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.projectLabel}
                      </span>
                    </div>
                    <h3
                      className="mt-1.5 text-base font-semibold leading-snug"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <Wrench
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: "var(--text-muted)" }}
                    aria-hidden="true"
                  />
                </div>

                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.context}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--accent-border)]"
                    style={{
                      backgroundColor: isOpen
                        ? "var(--accent-soft)"
                        : "var(--bg-elevated)",
                      borderColor: isOpen
                        ? "var(--accent-border)"
                        : "var(--border-hairline)",
                      color: isOpen ? "var(--accent)" : "var(--text-primary)",
                    }}
                  >
                    <span>
                      {isOpen ? "Hide technical detail" : "Read technical detail"}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded px-2 py-0.5 font-mono text-[10px]"
                        style={{
                          backgroundColor: "var(--bg-subtle)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {isOpen && (
                  <div
                    id={panelId}
                    className="animate-panel-enter mt-4 space-y-3 border-t pt-4"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <div>
                      <div
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--accent)" }}
                      >
                        Contribution
                      </div>
                      <p
                        className="mt-1 text-xs leading-relaxed sm:text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {item.contribution}
                      </p>
                    </div>

                    <div>
                      <div
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--emerald-text)" }}
                      >
                        Outcome
                      </div>
                      <p
                        className="mt-1 text-xs leading-relaxed sm:text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {item.outcome}
                      </p>
                    </div>

                    {item.caveat && (
                      <div
                        className="flex items-start gap-2 rounded-lg border px-3 py-2 text-xs font-medium"
                        style={{
                          backgroundColor: "var(--amber-soft)",
                          borderColor: "var(--amber-border)",
                          color: "var(--amber-text)",
                        }}
                      >
                        <AlertTriangle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.caveat}</span>
                      </div>
                    )}

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectProject(item.relatedProjectId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-80"
                        style={{ color: "var(--accent)" }}
                      >
                        <span>Inspect related project case study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
