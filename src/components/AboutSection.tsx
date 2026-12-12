import React from "react";
import { CheckCircle2, Compass } from "lucide-react";
import { aboutData } from "@/data/portfolioData";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b py-16 sm:py-22"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--accent)" }}>
          <span>01 / About</span>
        </div>

        <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--text-primary)" }}
            >
              {aboutData.heading}
            </h2>

            <div
              className="mt-6 space-y-4 text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {aboutData.principles.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-xl border p-4"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <h3
                    className="text-sm font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {principle.title}
                  </h3>
                  <p
                    className="mt-1.5 text-xs leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div className="flex items-center gap-2">
                <Compass
                  className="h-4 w-4"
                  style={{ color: "var(--accent)" }}
                  aria-hidden="true"
                />
                <h3
                  className="text-sm font-semibold tracking-wide uppercase"
                  style={{ color: "var(--text-primary)" }}
                >
                  Core Engineering Strengths
                </h3>
              </div>

              <ul className="mt-4 space-y-2.5">
                {aboutData.themes.map((theme) => (
                  <li key={theme} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--accent)" }}
                      aria-hidden="true"
                    />
                    <span style={{ color: "var(--text-secondary)" }}>
                      {theme}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
