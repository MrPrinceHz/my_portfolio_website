"use client";

import React, { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, Code2, Info, Layers } from "lucide-react";
import type {
  ArchitectureDiagramSpec,
  ArchitectureNode,
} from "@/data/portfolioData";

interface ArchitectureDiagramProps {
  diagram: ArchitectureDiagramSpec;
  compact?: boolean;
}

const kindStyles: Record<
  ArchitectureNode["kind"],
  { badge: string; border: string; bg: string; dot: string }
> = {
  input: {
    badge: "Input / Trigger",
    border: "var(--border-strong)",
    bg: "var(--bg-elevated)",
    dot: "var(--text-secondary)",
  },
  core: {
    badge: "Core Logic",
    border: "var(--accent-border)",
    bg: "var(--accent-soft)",
    dot: "var(--accent)",
  },
  guardrail: {
    badge: "Guardrail / Validation",
    border: "var(--amber-border)",
    bg: "var(--amber-soft)",
    dot: "var(--amber-text)",
  },
  data: {
    badge: "State / Bus / DB",
    border: "var(--emerald-border)",
    bg: "var(--emerald-soft)",
    dot: "var(--emerald-text)",
  },
  output: {
    badge: "Channel / Output",
    border: "var(--border-strong)",
    bg: "var(--bg-elevated)",
    dot: "var(--accent)",
  },
};

export function ArchitectureDiagram({
  diagram,
  compact = false,
}: ArchitectureDiagramProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    diagram.nodes[1]?.id ?? diagram.nodes[0]?.id ?? "",
  );
  const [showMermaid, setShowMermaid] = useState(false);

  const lanes = useMemo(() => {
    const grouped = new Map<number, ArchitectureNode[]>();
    for (const node of diagram.nodes) {
      const list = grouped.get(node.lane) ?? [];
      list.push(node);
      grouped.set(node.lane, list);
    }
    return Array.from(grouped.entries()).sort((a, b) => a[0] - b[0]);
  }, [diagram.nodes]);

  const selectedNode =
    diagram.nodes.find((n) => n.id === selectedNodeId) ?? diagram.nodes[0];

  const connectedNodeIds = useMemo(() => {
    const set = new Set<string>();
    if (!selectedNode) return set;
    for (const edge of diagram.edges) {
      if (edge.from === selectedNode.id) set.add(edge.to);
      if (edge.to === selectedNode.id) set.add(edge.from);
    }
    return set;
  }, [diagram.edges, selectedNode]);

  const incomingLabels = useMemo(() => {
    if (!selectedNode) return [];
    return diagram.edges
      .filter((e) => e.to === selectedNode.id)
      .map((e) => diagram.nodes.find((n) => n.id === e.from)?.label)
      .filter((v): v is string => Boolean(v));
  }, [diagram.edges, diagram.nodes, selectedNode]);

  const outgoingLabels = useMemo(() => {
    if (!selectedNode) return [];
    return diagram.edges
      .filter((e) => e.from === selectedNode.id)
      .map((e) => diagram.nodes.find((n) => n.id === e.to)?.label)
      .filter((v): v is string => Boolean(v));
  }, [diagram.edges, diagram.nodes, selectedNode]);

  return (
    <div
      className="rounded-2xl border p-4 sm:p-5"
      style={{
        backgroundColor: "var(--bg-subtle)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-3.5" style={{ borderColor: "var(--border-hairline)" }}>
        <div>
          <div className="flex items-center gap-2">
            <Layers
              className="h-4 w-4 shrink-0"
              style={{ color: "var(--accent)" }}
              aria-hidden="true"
            />
            <h4
              className="text-sm font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {diagram.title}
            </h4>
          </div>
          <p
            className="mt-1 font-mono text-[11px]"
            style={{ color: "var(--text-muted)" }}
          >
            {diagram.caption}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowMermaid((prev) => !prev)}
          aria-expanded={showMermaid}
          className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors hover:border-[var(--accent-border)]"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
            color: "var(--text-secondary)",
          }}
        >
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showMermaid ? "Hide Mermaid Spec" : "Mermaid Spec"}</span>
        </button>
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px]" style={{ color: "var(--text-muted)" }}>
        {(Object.keys(kindStyles) as ArchitectureNode["kind"][]).map((kind) => (
          <span key={kind} className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: kindStyles[kind].dot }}
              aria-hidden="true"
            />
            <span>{kindStyles[kind].badge}</span>
          </span>
        ))}
        <span className="ml-auto hidden font-mono text-[11px] sm:inline">
          Select any node to inspect flow
        </span>
      </div>

      {/* Responsive multi-stage pipeline flow */}
      <div
        className={`mt-4 grid gap-2.5 ${
          compact
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        }`}
      >
        {lanes.map(([laneNumber, laneNodes], laneIndex) => (
          <div
            key={laneNumber}
            className="flex flex-col justify-between rounded-xl border p-2.5"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-hairline)",
            }}
          >
            <div>
              <div className="mb-2 flex items-center justify-between px-1">
                <span
                  className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  Stage {String(laneIndex + 1).padStart(2, "0")}
                </span>
                {laneIndex < lanes.length - 1 && (
                  <span
                    className="inline-flex items-center gap-1 font-mono text-[10px]"
                    style={{ color: "var(--accent)" }}
                    aria-hidden="true"
                  >
                    <span className="hidden sm:inline">
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    <span className="sm:hidden">
                      <ArrowDown className="h-3 w-3" />
                    </span>
                  </span>
                )}
              </div>

              <div className="space-y-2">
                {laneNodes.map((node) => {
                  const style = kindStyles[node.kind];
                  const isSelected = selectedNode?.id === node.id;
                  const isConnected = connectedNodeIds.has(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      aria-pressed={isSelected}
                      className="w-full rounded-lg border px-3 py-2 text-left transition-all"
                      style={{
                        backgroundColor: isSelected
                          ? style.bg
                          : "var(--bg-elevated)",
                        borderColor: isSelected
                          ? "var(--accent)"
                          : isConnected
                            ? style.border
                            : "var(--border-hairline)",
                        boxShadow: isSelected
                          ? "0 0 0 1px var(--accent)"
                          : undefined,
                      }}
                    >
                      <div className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: style.dot }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div
                            className="text-xs font-semibold leading-snug"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {node.label}
                          </div>
                          {node.sublabel && (
                            <div
                              className="mt-0.5 truncate font-mono text-[10px]"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {node.sublabel}
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Node Inspection Panel */}
      {selectedNode && (
        <div
          className="mt-4 rounded-xl border p-3.5"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--accent-border)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase"
                style={{
                  backgroundColor: kindStyles[selectedNode.kind].bg,
                  color: kindStyles[selectedNode.kind].dot,
                }}
              >
                {kindStyles[selectedNode.kind].badge}
              </span>
              <span
                className="text-sm font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {selectedNode.label}
              </span>
            </div>
            {selectedNode.sublabel && (
              <span
                className="font-mono text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {selectedNode.sublabel}
              </span>
            )}
          </div>

          <p
            className="mt-2 text-xs leading-relaxed sm:text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            {selectedNode.detail}
          </p>

          {(incomingLabels.length > 0 || outgoingLabels.length > 0) && (
            <div
              className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 border-t pt-2 font-mono text-[11px]"
              style={{
                borderColor: "var(--border-hairline)",
                color: "var(--text-muted)",
              }}
            >
              {incomingLabels.length > 0 && (
                <span>
                  <strong style={{ color: "var(--text-secondary)" }}>
                    From:
                  </strong>{" "}
                  {incomingLabels.join(", ")}
                </span>
              )}
              {outgoingLabels.length > 0 && (
                <span>
                  <strong style={{ color: "var(--text-secondary)" }}>
                    To:
                  </strong>{" "}
                  {outgoingLabels.join(", ")}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {diagram.note && (
        <div
          className="mt-3 flex items-start gap-2 rounded-lg border px-3 py-2 text-xs"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
            color: "var(--text-muted)",
          }}
        >
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0"
            style={{ color: "var(--accent)" }}
            aria-hidden="true"
          />
          <span>{diagram.note}</span>
        </div>
      )}

      {showMermaid && (
        <div className="mt-3">
          <pre
            className="overflow-x-auto rounded-xl border p-3.5 font-mono text-xs leading-relaxed"
            style={{
              backgroundColor: "var(--bg-canvas)",
              borderColor: "var(--border-hairline)",
              color: "var(--text-secondary)",
            }}
          >
            <code>{diagram.mermaidSource}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
