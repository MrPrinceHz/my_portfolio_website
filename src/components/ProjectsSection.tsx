"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Cpu,
  Layers,
  ShieldAlert,
} from "lucide-react";
import {
  architectureDiagrams,
  featuredProjects,
  otherWorkProjects,
  type ProjectFilterCategory,
} from "@/data/portfolioData";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

interface ProjectsSectionProps {
  onSelectProject: (projectId: string) => void;
}

const filterOptions: { id: ProjectFilterCategory; label: string }[] = [
  { id: "all", label: "All Featured" },
  { id: "conversational-ai", label: "Conversational AI & Omnichannel" },
  { id: "microservices-streaming", label: "Azure Microservices & Streaming" },
  { id: "data-evaluation", label: "LLM Data & Evaluation" },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("all");
  const [expandedArchIds, setExpandedArchIds] = useState<
    Record<string, boolean>
  >({});

  const visibleProjects = useMemo(() => {
    const sorted = [...featuredProjects].sort(
      (a, b) => a.displayOrder - b.displayOrder,
    );
    if (activeFilter === "all") return sorted;
    return sorted.filter((p) => p.filterCategory === activeFilter);
  }, [activeFilter]);

  const toggleArchitecture = (id: string) => {
    setExpandedArchIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="projects"
      className="border-b py-16 sm:py-22"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div
              className="font-mono text-xs font-semibold tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              03 / Featured Projects
            </div>
            <h2
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Production GenAI platforms, microservices, and data pipelines
            </h2>
            <p
              className="mt-3 text-base"
              style={{ color: "var(--text-muted)" }}
            >
              Three core engineering bodies of work, structured with explicit
              contribution boundaries, architectural diagrams, and verified
              caveats.
            </p>
          </div>

          {/* Working Category Filters */}
          <div
            role="group"
            aria-label="Filter featured projects by domain"
            className="flex flex-wrap gap-2"
          >
            {filterOptions.map((option) => {
              const isSelected = activeFilter === option.id;
              const count =
                option.id === "all"
                  ? featuredProjects.length
                  : featuredProjects.filter(
                      (p) => p.filterCategory === option.id,
                    ).length;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isSelected}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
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
                  <span>{option.label}</span>
                  <span
                    className="rounded px-1.5 py-0.5 font-mono text-[10px]"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project Cards */}
        <div className="mt-10 space-y-8">
          {visibleProjects.map((project) => {
            const isArchExpanded = Boolean(expandedArchIds[project.id]);
            const mainDiagram =
              architectureDiagrams[project.architectureDiagramId];
            const secondaryDiagram = project.secondaryDiagramId
              ? architectureDiagrams[project.secondaryDiagramId]
              : null;

            return (
              <article
                key={project.id}
                className="rounded-2xl border p-6 transition-colors hover:border-[var(--accent-border)] sm:p-7"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-5" style={{ borderColor: "var(--border-hairline)" }}>
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="rounded-md px-2.5 py-1 font-mono text-xs font-semibold"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent)",
                        }}
                      >
                        {project.orderLabel}
                      </span>
                      <span
                        className="text-xs font-medium"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {project.category}
                      </span>
                    </div>

                    <h3
                      className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {project.subtitle}
                    </p>
                    <p
                      className="mt-3 text-sm leading-relaxed sm:text-base"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleArchitecture(project.id)}
                      aria-expanded={isArchExpanded}
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent-border)]"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-strong)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {isArchExpanded
                          ? "Hide Architecture"
                          : "Preview Architecture"}
                      </span>
                      {isArchExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-ink)",
                      }}
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Key Contributions Preview & Attribution */}
                <div className="mt-5 grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div
                      className="font-mono text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Key Personal Contributions ({project.contributions.length}{" "}
                      workstreams)
                    </div>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {project.contributions.map((group) => (
                        <li
                          key={group.title}
                          className="rounded-xl border px-3.5 py-2.5"
                          style={{
                            backgroundColor: "var(--bg-subtle)",
                            borderColor: "var(--border-hairline)",
                          }}
                        >
                          <div
                            className="text-xs font-semibold"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {group.title}
                          </div>
                          <div
                            className="mt-1 line-clamp-2 text-xs"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {group.points[0]}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    {/* Verified Metric / Benchmark Box */}
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border p-3.5"
                        style={{
                          backgroundColor: metric.isCaveated
                            ? "var(--amber-soft)"
                            : "var(--bg-subtle)",
                          borderColor: metric.isCaveated
                            ? "var(--amber-border)"
                            : "var(--border-hairline)",
                        }}
                      >
                        <div className="flex items-start gap-2">
                          {metric.isCaveated && (
                            <AlertTriangle
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: "var(--amber-text)" }}
                              aria-hidden="true"
                            />
                          )}
                          <div>
                            <div
                              className="text-xs font-medium"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {metric.label}
                            </div>
                            <div
                              className="mt-0.5 font-mono text-sm font-semibold"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {metric.value}
                            </div>
                            {metric.isCaveated && (
                              <div
                                className="mt-1 text-[11px] font-semibold"
                                style={{ color: "var(--amber-text)" }}
                              >
                                {project.metricCaveats[0]}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Attribution Summary */}
                    <div
                      className="rounded-xl border p-3.5"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--text-primary)" }}>
                        <ShieldAlert
                          className="h-3.5 w-3.5"
                          style={{ color: "var(--accent)" }}
                          aria-hidden="true"
                        />
                        <span>Attribution Boundary</span>
                      </div>
                      <p
                        className="mt-1.5 text-xs leading-relaxed"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {project.attributionNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tech Stack Row */}
                <div
                  className="mt-5 flex flex-wrap items-center gap-1.5 border-t pt-4"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <span
                    className="mr-1.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Cpu className="h-3 w-3" aria-hidden="true" />
                    <span>Built with:</span>
                  </span>
                  {project.technologyBuiltWith.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        borderColor: "var(--accent-border)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologyIntegrated.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border-hairline)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Inline Expandable Architecture Diagram */}
                {isArchExpanded && (
                  <div className="animate-panel-enter mt-6 space-y-4">
                    <ArchitectureDiagram diagram={mainDiagram} compact />
                    {secondaryDiagram && (
                      <ArchitectureDiagram diagram={secondaryDiagram} compact />
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Compact Other Work Section */}
        <div
          className="mt-16 border-t pt-12"
          style={{ borderColor: "var(--border-hairline)" }}
        >
          <div className="max-w-2xl">
            <h3
              className="text-lg font-semibold tracking-tight sm:text-xl"
              style={{ color: "var(--text-primary)" }}
            >
              Other Work & Prototypes
            </h3>
            <p
              className="mt-1.5 text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              Secondary experimental prototypes, client demo customizations, and
              analytical notebooks.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {otherWorkProjects.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border p-4 sm:p-5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4
                      className="text-base font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h4>
                    <span
                      className="rounded px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {item.type}
                    </span>
                  </div>

                  <p
                    className="mt-2.5 text-xs leading-relaxed sm:text-[13px]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.summary}
                  </p>

                  {item.verifiedFinding && (
                    <p
                      className="mt-2.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border-hairline)",
                        color: "var(--accent)",
                      }}
                    >
                      Observed result: {item.verifiedFinding}
                    </p>
                  )}

                  {item.attributionNote && (
                    <p
                      className="mt-2.5 text-[11px] italic"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Attribution note: {item.attributionNote}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border-hairline)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
