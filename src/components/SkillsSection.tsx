"use client";

import React, { useState } from "react";
import { Info } from "lucide-react";
import { skillGroups } from "@/data/portfolioData";

type SkillFilter = "all" | "built" | "integrated";

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>("all");

  return (
    <section
      id="skills"
      className="border-b py-16 sm:py-22"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div
              className="font-mono text-xs font-semibold tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              05 / Technical Skills
            </div>
            <h2
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Technologies & engineering stack
            </h2>
            <p
              className="mt-3 text-base"
              style={{ color: "var(--text-muted)" }}
            >
              Organized by domain and transparently tagged to distinguish core
              implementation technologies from integrated platforms and teammate
              infrastructure.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter technologies by contribution boundary"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { id: "all", label: "All Stack" },
                { id: "built", label: "Built With" },
                { id: "integrated", label: "Integrated / Platform" },
              ] as const
            ).map((option) => {
              const isSelected = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  aria-pressed={isSelected}
                  className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: isSelected
                      ? "var(--accent-soft)"
                      : "var(--bg-surface)",
                    borderColor: isSelected
                      ? "var(--accent)"
                      : "var(--border-hairline)",
                    color: isSelected
                      ? "var(--accent)"
                      : "var(--text-secondary)",
                  }}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => {
            const visibleSkills =
              filter === "all"
                ? group.skills
                : group.skills.filter((s) => s.attribution === filter);

            return (
              <div
                key={group.id}
                className="rounded-2xl border p-4 sm:p-5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <h3
                  className="text-sm font-semibold tracking-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  {group.category}
                </h3>

                {visibleSkills.length > 0 ? (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {visibleSkills.map((skill) => {
                      const isBuilt = skill.attribution === "built";
                      return (
                        <span
                          key={skill.name}
                          className="inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-xs"
                          style={{
                            backgroundColor: isBuilt
                              ? "var(--accent-soft)"
                              : "var(--bg-subtle)",
                            borderColor: isBuilt
                              ? "var(--accent-border)"
                              : "var(--border-hairline)",
                            color: isBuilt
                              ? "var(--text-primary)"
                              : "var(--text-secondary)",
                          }}
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor: isBuilt
                                ? "var(--accent)"
                                : "var(--text-muted)",
                            }}
                            aria-hidden="true"
                          />
                          <span>{skill.name}</span>
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <p
                    className="mt-3.5 text-xs italic"
                    style={{ color: "var(--text-muted)" }}
                  >
                    No technologies in this filter view.
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div
          className="mt-6 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
            color: "var(--text-muted)",
          }}
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0"
            style={{ color: "var(--accent)" }}
            aria-hidden="true"
          />
          <span>
            Highlighted items indicate technologies used directly in
            personally authored services, orchestration, pipelines, or operator
            UIs. Neutral items denote integrated cloud platforms, BSPs,
            databases, or teammate-owned subsystems.
          </span>
        </div>
      </div>
    </section>
  );
}
