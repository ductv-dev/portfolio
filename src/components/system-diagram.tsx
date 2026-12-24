"use client";

import { AnimatePresence, motion } from "motion/react";

export type DiagramId = "landing" | "webapp" | "saas";

interface DiagramNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

interface Diagram {
  summary: string;
  nodes: DiagramNode[];
  edges: [string, string][];
}

const NODE_W = 132;
const NODE_H = 50;

// Node ids are shared between diagrams, so a node glides to its new place
// when the system grows instead of disappearing.
const DIAGRAMS: Record<DiagramId, Diagram> = {
  landing: {
    summary:
      "A visitor loads static pages from an edge network, and the contact form sends an email.",
    nodes: [
      { id: "client", label: "Visitor", x: 80, y: 200 },
      { id: "app", label: "Edge network", x: 240, y: 200 },
      { id: "pages", label: "Static pages", x: 400, y: 110 },
      { id: "mail", label: "Contact form", x: 400, y: 290 },
    ],
    edges: [
      ["client", "app"],
      ["app", "pages"],
      ["app", "mail"],
    ],
  },
  webapp: {
    summary:
      "A browser runs a React app that talks to a NestJS API, backed by PostgreSQL and a live socket channel.",
    nodes: [
      { id: "client", label: "Browser", x: 80, y: 90 },
      { id: "app", label: "React app", x: 240, y: 90 },
      { id: "api", label: "NestJS API", x: 240, y: 205 },
      { id: "db", label: "PostgreSQL", x: 240, y: 320 },
      { id: "socket", label: "Socket.IO", x: 400, y: 205 },
    ],
    edges: [
      ["client", "app"],
      ["app", "api"],
      ["api", "db"],
      ["api", "socket"],
      ["socket", "app"],
    ],
  },
  saas: {
    summary:
      "Several tenants share one web app and API. Access control guards the API, which uses PostgreSQL, a Redis cache, and a RabbitMQ queue with a worker.",
    nodes: [
      { id: "client", label: "Tenant A", x: 80, y: 50 },
      { id: "tenant2", label: "Tenant B", x: 80, y: 140 },
      { id: "app", label: "React app", x: 240, y: 95 },
      { id: "auth", label: "Access control", x: 400, y: 95 },
      { id: "api", label: "NestJS API", x: 240, y: 215 },
      { id: "cache", label: "Redis", x: 80, y: 265 },
      { id: "db", label: "PostgreSQL", x: 240, y: 345 },
      { id: "queue", label: "RabbitMQ", x: 400, y: 215 },
      { id: "worker", label: "Worker", x: 400, y: 345 },
    ],
    edges: [
      ["client", "app"],
      ["tenant2", "app"],
      ["app", "auth"],
      ["auth", "api"],
      ["api", "cache"],
      ["api", "db"],
      ["api", "queue"],
      ["queue", "worker"],
      ["worker", "db"],
    ],
  },
};

const SPRING = { type: "spring", stiffness: 170, damping: 22 } as const;

export function SystemDiagram({ id }: { id: DiagramId }) {
  const { nodes, edges, summary } = DIAGRAMS[id];
  const byId = new Map(nodes.map((node) => [node.id, node]));

  return (
    <svg viewBox="0 0 480 400" className="w-full" role="img" aria-label={summary}>
      {edges.map(([from, to], index) => {
        const a = byId.get(from)!;
        const b = byId.get(to)!;
        const d = `M${a.x} ${a.y}L${b.x} ${b.y}`;
        return (
          <g key={`${id}-${from}-${to}`}>
            <motion.path
              d={d}
              fill="none"
              strokeWidth={2}
              className="stroke-input"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.06 }}
            />
            {/* A pill-shaped request travelling along the connection. Hidden with CSS
                rather than a hook, so the static HTML matches on hydration. */}
            <motion.g
              className="motion-reduce:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <rect
                x={-9}
                y={-3.5}
                width={18}
                height={7}
                rx={3.5}
                className="fill-pill"
              >
                <animateMotion
                  path={d}
                  dur="2.4s"
                  begin={`${index * -0.55}s`}
                  repeatCount="indefinite"
                  rotate="auto"
                />
              </rect>
            </motion.g>
          </g>
        );
      })}
      <AnimatePresence initial={false}>
        {nodes.map((node) => (
          <motion.g
            key={node.id}
            initial={{ x: node.x, y: node.y, opacity: 0, scale: 0.6 }}
            animate={{ x: node.x, y: node.y, opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.15 } }}
            transition={SPRING}
          >
            <rect
              x={-NODE_W / 2}
              y={-NODE_H / 2}
              width={NODE_W}
              height={NODE_H}
              strokeWidth={1.5}
              className={
                node.id === "app" || node.id === "api"
                  ? "fill-primary stroke-primary"
                  : "fill-card stroke-input"
              }
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              className={
                node.id === "app" || node.id === "api"
                  ? "fill-primary-foreground text-[16px] font-semibold"
                  : "fill-foreground text-[16px] font-medium"
              }
            >
              {node.label}
            </text>
          </motion.g>
        ))}
      </AnimatePresence>
    </svg>
  );
}
