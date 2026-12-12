"use client";

import React, { useEffect, useRef } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  X,
} from "lucide-react";
import {
  architectureDiagrams,
  featuredProjects,
  type FeaturedProject,
} from "@/data/portfolioData";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

interface CaseStudyModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = featuredProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIdx > 0 ? featuredProjects[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < featuredProjects.length - 1
      ? featuredProjects[currentIdx + 1]
      : null;

  const mainDiagram = architectureDiagrams[project.architectureDiagramId];
  const secondaryDiagram = project.secondaryDiagramId
    ? architectureDiagrams[project.secondaryDiagramId]
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="animate-panel-enter relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: "var(--bg-canvas)",
          borderColor: "var(--border-strong)",
        }}
      >
        {/* Sticky Modal Header */}
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-md px-2 py-0.5 font-mono text-xs font-semibold"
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
              id="case-study-title"
              className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
              {project.title}
            </h3>
            <p
              className="mt-0.5 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              {project.subtitle}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors hover:border-[var(--accent-border)]"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-hairline)",
              color: "var(--text-primary)",
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
          <div className="space-y-8">
            {/* Business Context & System Overview */}
            <div className="grid gap-5 md:grid-cols-2">
              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <h4
                  className="font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  Business Context
                </h4>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {project.businessContext}
                </p>
              </div>

              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <h4
                  className="font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  System Overview
                </h4>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {project.overview}
                </p>
              </div>
            </div>

            {/* Verified Outcomes & Benchmark Caveats */}
            {(project.metrics.length > 0 || project.metricCaveats.length > 0) && (
              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: "var(--amber-soft)",
                  borderColor: "var(--amber-border)",
                }}
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--amber-text)" }}
                    aria-hidden="true"
                  />
                  <h4
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--amber-text)" }}
                  >
                    Verified Scope, Benchmarks & Limitations
                  </h4>
                </div>

                {project.metrics.length > 0 && (
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border px-3.5 py-2.5"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-hairline)",
                        }}
                      >
                        <div
                          className="text-xs"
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
                      </div>
                    ))}
                  </div>
                )}

                {project.metricCaveats.length > 0 && (
                  <ul className="mt-3 space-y-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                    {project.metricCaveats.map((caveat) => (
                      <li key={caveat} className="font-medium">
                        • {caveat}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Personal Engineering Contributions */}
            <div>
              <h4
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--accent)" }}
              >
                My Engineering Contributions
              </h4>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {project.contributions.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-xl border p-4"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    <h5
                      className="text-sm font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {group.title}
                    </h5>
                    <ul className="mt-2.5 space-y-2">
                      {group.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-relaxed sm:text-[13px]"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: "var(--accent)" }}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Engineering Challenges */}
            <div>
              <h4
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--accent)" }}
              >
                Selected Engineering Challenges
              </h4>
              <div className="mt-3 space-y-3">
                {project.engineeringChallenges.map((item) => (
                  <div
                    key={item.challenge}
                    className="rounded-xl border p-4"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-hairline)",
                    }}
                  >
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      Challenge: {item.challenge}
                    </div>
                    <p
                      className="mt-1.5 text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <strong style={{ color: "var(--accent)" }}>
                        Approach:
                      </strong>{" "}
                      {item.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Visuals */}
            <div className="space-y-4">
              <h4
                className="font-mono text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--accent)" }}
              >
                Conceptual Architecture
              </h4>
              <ArchitectureDiagram diagram={mainDiagram} />
              {secondaryDiagram && (
                <ArchitectureDiagram diagram={secondaryDiagram} />
              )}
            </div>

            {/* Technology Breakdown: Built With vs Integrated */}
            <div className="grid gap-4 md:grid-cols-2">
              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <h4
                  className="font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  Built With (Primary Contributions)
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologyBuiltWith.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2.5 py-1 font-mono text-xs"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        borderColor: "var(--accent-border)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-hairline)",
                }}
              >
                <h4
                  className="font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  Integrated / Platform Technologies
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologyIntegrated.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2.5 py-1 font-mono text-xs"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-hairline)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Attribution Boundary */}
            <div
              className="rounded-xl border p-4"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-strong)",
              }}
            >
              <div className="flex items-center gap-2">
                <ShieldAlert
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--accent)" }}
                  aria-hidden="true"
                />
                <h4
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-primary)" }}
                >
                  Attribution Boundary
                </h4>
              </div>
              <p
                className="mt-2 text-xs leading-relaxed sm:text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                {project.attributionNote}
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Footer Navigation Between Case Studies */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5 sm:px-7"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div>
            {prevProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(prevProject.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--accent-border)]"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-hairline)",
                  color: "var(--text-primary)",
                }}
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{prevProject.orderLabel}</span>
              </button>
            ) : (
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                Start of case studies
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {nextProject && (
              <button
                type="button"
                onClick={() => onSelectProject(nextProject.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--accent-border)]"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-hairline)",
                  color: "var(--text-primary)",
                }}
              >
                <span>Next: {nextProject.orderLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-3.5 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
