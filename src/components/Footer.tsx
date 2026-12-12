import React from "react";
import { navItems } from "@/config/siteConfig";

export function Footer() {
  return (
    <footer
      className="border-t py-8"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-canvas)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <div
            className="text-sm font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Prince Hazarika
          </div>
          <p
            className="mt-0.5 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            AI/ML Engineer · Generative AI · Multi-Agent Systems · Backend
            Architecture
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium transition-colors hover:underline"
              style={{ color: "var(--text-muted)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
