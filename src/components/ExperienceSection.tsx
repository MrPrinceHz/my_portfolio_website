import React from "react";
import { Briefcase, Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { experienceData } from "@/data/portfolioData";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b py-16 sm:py-22"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div
              className="font-mono text-xs font-semibold tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              06 / Experience
            </div>
            <h2
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              Professional timeline
            </h2>
            <p
              className="mt-3 text-base"
              style={{ color: "var(--text-muted)" }}
            >
              Verified career progression from AI/ML internship through
              accelerated full-time conversion into enterprise GenAI and backend
              engineering.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 text-xs font-medium md:self-auto"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-hairline)",
              color: "var(--text-secondary)",
            }}
          >
            <Briefcase
              className="h-3.5 w-3.5"
              style={{ color: "var(--accent)" }}
              aria-hidden="true"
            />
            <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
              {experienceData.company}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px]">
              {experienceData.overallPeriod}
            </span>
          </div>
        </div>

        {/* Career Progression Container */}
        <div
          className="mt-10 rounded-2xl border p-5 sm:p-7"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            <div>
              <h3
                className="text-lg font-semibold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                {experienceData.company}
              </h3>
              <p
                className="mt-1 text-xs sm:text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                {experienceData.conversionNote}
              </p>
            </div>

            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium"
              style={{
                backgroundColor: "var(--emerald-soft)",
                borderColor: "var(--emerald-border)",
                color: "var(--emerald-text)",
              }}
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Converted in 2 months</span>
            </span>
          </div>

          {/* Vertical Timeline */}
          <div className="relative mt-6 space-y-6 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-[var(--border-strong)]">
            {experienceData.roles.map((role, idx) => {
              const isCurrent = idx === 0;
              return (
                <article
                  key={role.id}
                  className="relative rounded-xl border p-4 sm:p-5"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: isCurrent
                      ? "var(--accent-border)"
                      : "var(--border-hairline)",
                  }}
                >
                  {/* Timeline Node */}
                  <span
                    className="absolute top-5 -left-6 flex h-4 w-4 items-center justify-center rounded-full border-2"
                    style={{
                      backgroundColor: isCurrent
                        ? "var(--accent)"
                        : "var(--bg-surface)",
                      borderColor: isCurrent
                        ? "var(--accent)"
                        : "var(--border-strong)",
                    }}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4
                          className="text-base font-semibold tracking-tight sm:text-lg"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {role.title}
                        </h4>
                        <span
                          className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium"
                          style={{
                            backgroundColor: isCurrent
                              ? "var(--accent-soft)"
                              : "var(--bg-surface)",
                            borderColor: isCurrent
                              ? "var(--accent-border)"
                              : "var(--border-hairline)",
                            color: isCurrent
                              ? "var(--accent)"
                              : "var(--text-muted)",
                          }}
                        >
                          {role.employmentType}
                        </span>
                      </div>

                      {role.highlightBadge && (
                        <p
                          className="mt-1 font-mono text-[11px]"
                          style={{ color: "var(--emerald-text)" }}
                        >
                          {role.highlightBadge}
                        </p>
                      )}
                    </div>

                    <div
                      className="inline-flex items-center gap-1.5 font-mono text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <Calendar
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--accent)" }}
                        aria-hidden="true"
                      />
                      <span>{role.period}</span>
                    </div>
                  </div>

                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {role.summary}
                  </p>

                  <ul className="mt-3.5 space-y-2">
                    {role.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed sm:text-[13px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: "var(--accent)" }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
