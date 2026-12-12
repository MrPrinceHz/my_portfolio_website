"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Cpu, Layers, ShieldCheck, Terminal } from "lucide-react";
import { featuredProjects, heroData } from "@/data/portfolioData";

interface HeroSectionProps {
  onSelectProject: (projectId: string) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div
        className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-75"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 35%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-26">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial headline & CTAs */}
          <div className="lg:col-span-7">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--accent-border)",
                color: "var(--accent)",
              }}
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{heroData.eyebrow}</span>
            </div>

            <h1
              className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
              style={{ color: "var(--text-primary)" }}
            >
              {heroData.headline}
            </h1>

            <p
              className="mt-4 text-base font-medium sm:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {heroData.subheadline}
            </p>

            <p
              className="mt-4 max-w-2xl text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {heroData.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--accent-border)]"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-strong)",
                  color: "var(--text-primary)",
                }}
              >
                <span>Get in Touch</span>
              </a>
            </div>

            <p
              className="mt-8 border-t pt-5 font-mono text-xs tracking-wide sm:text-[13px]"
              style={{
                borderColor: "var(--border-hairline)",
                color: "var(--text-muted)",
              }}
            >
              {heroData.expertiseLine}
            </p>
          </div>

          {/* Right side: Engineer Profile & Systems Overview Card */}
          <div className="lg:col-span-5">
            <div
              className="rounded-2xl border p-5 shadow-sm sm:p-6"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-hairline)",
              }}
            >
              <div
                className="flex items-center gap-4 border-b pb-5"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <div
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border bg-white shadow-inner"
                  style={{ borderColor: "var(--border-strong)" }}
                >
                  <Image
                    src={heroData.profileCard.imageSrc}
                    alt={heroData.profileCard.imageAlt}
                    width={96}
                    height={96}
                    priority
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2
                      className="text-lg font-semibold tracking-tight"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {heroData.profileCard.name}
                    </h2>
                  </div>
                  <p
                    className="mt-0.5 text-sm font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    {heroData.profileCard.role}
                  </p>
                  <p
                    className="mt-1.5 text-xs leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {heroData.profileCard.positioning}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div
                  className="flex items-center justify-between text-xs font-medium tracking-wider uppercase"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span>Engineering Focus</span>
                  <span className="font-mono">Systems View</span>
                </div>

                <div className="space-y-2.5">
                  {heroData.profileCard.focusPillars.map((pillar, idx) => {
                    const Icons = [ShieldCheck, Layers, Cpu];
                    const Icon = Icons[idx % Icons.length];
                    return (
                      <div
                        key={pillar.label}
                        className="flex items-start gap-3 rounded-xl border px-3.5 py-2.5"
                        style={{
                          backgroundColor: "var(--bg-subtle)",
                          borderColor: "var(--border-hairline)",
                        }}
                      >
                        <Icon
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: "var(--accent)" }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div
                            className="text-xs font-semibold"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {pillar.label}
                          </div>
                          <div
                            className="text-xs"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {pillar.value}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className="mt-5 border-t pt-4"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <div
                  className="mb-2.5 text-xs font-medium tracking-wider uppercase"
                  style={{ color: "var(--text-muted)" }}
                >
                  Featured Case Studies
                </div>
                <div className="space-y-1.5">
                  {featuredProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="group flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors hover:border-[var(--accent-border)]"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-hairline)",
                      }}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className="font-mono text-[11px] font-semibold"
                          style={{ color: "var(--accent)" }}
                        >
                          {project.orderLabel.replace("PROJECT ", "")}
                        </span>
                        <span
                          className="truncate font-medium"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {project.title}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: "var(--text-muted)" }}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
