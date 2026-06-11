"use client";

import { useEffect, useState, useCallback } from "react";

const DEV_ELEMENTS = [
  "</>",
  "{}",
  "[]",
  "();",
  "=>",
  "npm",
  "git",
  "API",
  "SQL",
  "AI",
  "fn",
  "if",
  "UX",
  "TS",
  "JS",
  "⚡",
  "◆",
  "01",
  "/**/",
  "import",
  "async",
  "dev",
  "bug",
  "fix",
  "push",
  "pull",
  "run",
  "build",
  "test",
  "deploy",
  "cloud",
  "docker",
  "react",
  "node",
  "css",
  "html",
  "json",
  "http",
  "rest",
  "graphql",
  "redis",
  "mongo",
  "kafka",
  "lambda",
  "ci/cd",
  "merge",
  "branch",
  "commit",
  "debug",
  "refactor",
  "scale",
  "ship",
  "code",
  "app",
  "web",
  "mobile",
  "saas",
  "mvp",
  "prod",
  "beta",
  "v1.0",
  "null",
  "true",
  "void",
  "class",
  "const",
  "let",
  "var",
  "return",
  "while",
  "for",
  "try",
  "catch",
  "throw",
  "new",
  "this",
  "super",
  "enum",
  "type",
  "interface",
  "export",
  "default",
  "await",
  "yield",
  "map",
  "filter",
  "reduce",
  "pipe",
  "hook",
  "props",
  "state",
  "cache",
  "queue",
  "stack",
  "heap",
  "byte",
  "bit",
  "ping",
  "port",
  "host",
  "dns",
  "ssl",
  "jwt",
  "oauth",
  "auth",
  "crud",
  "orm",
  "sql",
  "nosql",
  "grpc",
  "ws",
  "sse",
  "cdn",
  "sdk",
  "cli",
  "ide",
  "lint",
  "fmt",
  "diff",
  "patch",
  "fork",
  "star",
  "issue",
  "pr",
  "wip",
  "todo",
  "hack",
  "yolo",
  "shipit",
  "lgtm",
  "nvm",
  "pnpm",
  "yarn",
  "vite",
  "next",
  "turbo",
  "jest",
  "cypress",
  "playwright",
  "storybook",
  "figma",
  "pixel",
  "ux",
  "ui",
  "api",
  "db",
  "io",
  "os",
  "cpu",
  "gpu",
  "ram",
  "ssd",
  "k8s",
  "aws",
  "gcp",
  "azure",
  "vercel",
  "heroku",
  "netlify",
  "fly",
  "railway",
  "render",
  "supabase",
  "firebase",
  "prisma",
  "drizzle",
  "trpc",
  "zod",
  "redux",
  "zustand",
  "mobx",
  "rxjs",
  "vue",
  "svelte",
  "solid",
  "astro",
  "remix",
  "nuxt",
  "gatsby",
  "webpack",
  "rollup",
  "esbuild",
  "swc",
  "babel",
  "postcss",
  "sass",
  "less",
  "tailwind",
  "chakra",
  "mui",
  "radix",
  "shadcn",
  "framer",
  "gsap",
  "three",
  "webgl",
  "canvas",
  "svg",
  "wasm",
  "rust",
  "go",
  "py",
  "rb",
  "php",
  "java",
  "kt",
  "swift",
  "dart",
  "flutter",
  "rn",
  "expo",
  "capacitor",
  "electron",
  "tauri",
  "ionic",
  "pwa",
  "ssr",
  "csr",
  "ssg",
  "isr",
  "edge",
  "lambda",
  "serverless",
  "micro",
  "mono",
  "repo",
  "mono",
  "lerna",
  "nx",
  "turborepo",
];

interface TrailParticle {
  id: number;
  x: number;
  y: number;
  element: string;
  opacity: number;
  scale: number;
  rotation: number;
}

export default function MagicCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<TrailParticle[]>([]);
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);

  const spawnParticle = useCallback((x: number, y: number) => {
    const element = DEV_ELEMENTS[Math.floor(Math.random() * DEV_ELEMENTS.length)];
    const particle: TrailParticle = {
      id: Date.now() + Math.random(),
      x: x + (Math.random() - 0.5) * 20,
      y: y + (Math.random() - 0.5) * 20,
      element,
      opacity: 0.9,
      scale: 0.6 + Math.random() * 0.5,
      rotation: (Math.random() - 0.5) * 40,
    };
    setTrail((prev) => [...prev.slice(-18), particle]);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    setEnabled(true);
    document.body.classList.add("magic-cursor-active");

    let tick = 0;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      tick++;
      if (tick % 2 === 0) spawnParticle(e.clientX, e.clientY);
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const fadeInterval = setInterval(() => {
      setTrail((prev) =>
        prev
          .map((p) => ({ ...p, opacity: p.opacity - 0.04, y: p.y + 0.5 }))
          .filter((p) => p.opacity > 0)
      );
    }, 40);

    return () => {
      document.body.classList.remove("magic-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      clearInterval(fadeInterval);
    };
  }, [spawnParticle]);

  if (!enabled) return null;

  return (
    <>
      {trail.map((p) => (
        <span
          key={p.id}
          className="fixed pointer-events-none z-[9998] font-mono text-magic-light select-none"
          style={{
            left: p.x,
            top: p.y,
            opacity: p.opacity,
            transform: `translate(-50%, -50%) scale(${p.scale}) rotate(${p.rotation}deg)`,
            fontSize: "11px",
            textShadow: "0 0 8px rgba(192, 132, 252, 0.8)",
          }}
        >
          {p.element}
        </span>
      ))}

      {visible && (
        <div
          className="fixed pointer-events-none z-[9999]"
          style={{ left: pos.x, top: pos.y, transform: "translate(-50%, -50%)" }}
        >
          <div
            className={`rounded-full border-2 border-magic-light/60 transition-transform duration-150 ${
              clicking ? "w-6 h-6 bg-magic/30" : "w-8 h-8"
            }`}
            style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.6)" }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-magic-light shadow-magic" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border border-magic/40 animate-ping" />
        </div>
      )}
    </>
  );
}
