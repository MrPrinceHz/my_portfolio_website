import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div
        className="max-w-md rounded-2xl border p-8 text-center"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-hairline)",
        }}
      >
        <p
          className="font-mono text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          404 / Route Not Found
        </p>
        <h1
          className="mt-3 text-2xl font-semibold tracking-tight"
          style={{ color: "var(--text-primary)" }}
        >
          Page not found
        </h1>
        <p
          className="mt-2 text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          The requested path does not exist on this portfolio.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-ink)",
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
