"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Settings2,
} from "lucide-react";
import { contactConfig } from "@/config/siteConfig";
import { contactData } from "@/data/portfolioData";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ContactSection() {
  const [copiedSummary, setCopiedSummary] = useState(false);

  const configuredChannels = [
    contactConfig.email
      ? {
          id: "email",
          label: "Email",
          value: contactConfig.email,
          href: `mailto:${contactConfig.email}`,
          icon: Mail,
          external: false,
        }
      : null,
    contactConfig.linkedinUrl
      ? {
          id: "linkedin",
          label: "LinkedIn",
          value: "LinkedIn Profile",
          href: contactConfig.linkedinUrl,
          icon: LinkedInIcon,
          external: true,
        }
      : null,
    contactConfig.githubUrl
      ? {
          id: "github",
          label: "GitHub",
          value: "GitHub Profile",
          href: contactConfig.githubUrl,
          icon: GitHubIcon,
          external: true,
        }
      : null,
    contactConfig.resumePath
      ? {
          id: "resume",
          label: "Resume",
          value: "View / Download Resume",
          href: contactConfig.resumePath,
          icon: FileText,
          external: true,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  const handleCopySummary = async () => {
    const summaryText =
      "Prince Hazarika — AI/ML Engineer | Generative AI, Multi-Agent Systems, Conversational AI, Python & Azure/AWS Backend Architecture.";
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-2xl border p-6 sm:p-10"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div
                className="font-mono text-xs font-semibold tracking-widest uppercase"
                style={{ color: "var(--accent)" }}
              >
                07 / Contact
              </div>
              <h2
                className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                style={{ color: "var(--text-primary)" }}
              >
                {contactData.heading}
              </h2>
              <p
                className="mt-4 max-w-xl text-base leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {contactData.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent-border)]"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-strong)",
                    color: "var(--text-primary)",
                  }}
                >
                  {copiedSummary ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--emerald-text)" }}
                        aria-hidden="true"
                      />
                      <span>Profile Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Engineer Summary</span>
                    </>
                  )}
                </button>

                <a
                  href="#projects"
                  className="inline-flex items-center rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-ink)",
                  }}
                >
                  Review Case Studies
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              {configuredChannels.length > 0 ? (
                <div className="space-y-3">
                  {configuredChannels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <a
                        key={channel.id}
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={
                          channel.external ? "noopener noreferrer" : undefined
                        }
                        className="flex items-center justify-between rounded-xl border px-4 py-3 transition-colors hover:border-[var(--accent-border)]"
                        style={{
                          backgroundColor: "var(--bg-elevated)",
                          borderColor: "var(--border-hairline)",
                        }}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            className="h-4 w-4 shrink-0"
                            style={{ color: "var(--accent)" }}
                            aria-hidden="true"
                          />
                          <span>
                            <span
                              className="block text-xs"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {channel.label}
                            </span>
                            <span
                              className="block text-sm font-medium"
                              style={{ color: "var(--text-primary)" }}
                            >
                              {channel.value}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--text-muted)" }}
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              ) : (
                <div
                  className="rounded-xl border p-5"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border-hairline)",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Settings2
                      className="h-4 w-4"
                      style={{ color: "var(--accent)" }}
                      aria-hidden="true"
                    />
                    <h3
                      className="text-sm font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      Contact Links Configuration
                    </h3>
                  </div>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Direct links for Email, LinkedIn, GitHub, and Resume are
                    intentionally omitted until supplied in{" "}
                    <code className="font-mono text-[11px]">
                      src/config/siteConfig.ts
                    </code>
                    , avoiding placeholder or broken URLs.
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
                    {["Email", "LinkedIn", "GitHub", "Resume PDF"].map(
                      (slot) => (
                        <div
                          key={slot}
                          className="rounded-md border px-2.5 py-1.5"
                          style={{
                            backgroundColor: "var(--bg-surface)",
                            borderColor: "var(--border-hairline)",
                            color: "var(--text-muted)",
                          }}
                        >
                          {slot}: pending
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
