import githubStats from "./github-stats.json";

export type LinkRef = {
  label: string;
  href: string;
};

export type WorkEntry = {
  org: string;
  role: string;
  dates: string;
  url?: string;
  note?: string;
  points: string[];
  inlineLinks?: Record<string, string>;
};

const lcuStars = `${(Math.floor(githubStats.lcuStars / 100) * 100).toLocaleString("en-US")}+`;

const rankLabel = (rank: number | null | undefined, fallback: string, withArticle = false) => {
  if (typeof rank === "number" && rank > 0 && rank <= 10) {
    return withArticle ? `the #${rank} contributor` : `#${rank} contributor`;
  }
  return fallback;
};

const microsandboxIntro = rankLabel(
  githubStats.ranks.microsandbox,
  "among the top contributors",
  true,
);
const microsandboxBullet = rankLabel(githubStats.ranks.microsandbox, "top contributor");
const guillotineRank = rankLabel(githubStats.ranks.guillotine, "core contributor");
const tevmRank = rankLabel(githubStats.ranks.tevm, "core contributor");

export const PROFILE = {
  name: "Antton Lepretre",
  handle: "polarzero",
  githubHandle: "0xpolarzero",
  location: "Paris, France",
  email: "polarzero@amontlabs.com",
  site: "https://polarzero.xyz",
  links: [
    { label: "GitHub", href: "https://github.com/0xpolarzero" },
    { label: "X", href: "https://x.com/0xpolarzero" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/antton-lepretre" },
  ] satisfies LinkRef[],
  intro: [
    // Ravine positioning is mirrored across repos/profiles — see amontlabs.com/docs/ravine-positioning-sync.md
    `Founder Amont Labs, building Ravine: isolated computers for agents. Outside the machine, it enforces deterministic controls and records every disk write and network call. I also built and maintain LCU (${lcuStars} stars on GitHub), am ${microsandboxIntro} to microsandbox, and contribute to libkrun.`,
    "Previously a core contributor to Guillotine (a high-performance Zig EVM) and Tevm, and a software engineer at Primodium (backed by Paradigm, a16z Games, and Alliance). Almost all of my work is open source.",
  ],
  introLinks: {
    "Amont Labs": "https://amontlabs.com",
    Ravine: "https://ravine.sh",
    LCU: "https://github.com/amontlabs/lcu",
    microsandbox: "https://github.com/superradcompany/microsandbox",
    libkrun: "https://github.com/libkrun/libkrun",
    Guillotine: "https://github.com/evmts/guillotine",
    Tevm: "https://github.com/evmts/tevm",
    Primodium: "https://primodium.com",
  } as Record<string, string>,
} as const;

export const WORK: WorkEntry[] = [
  {
    org: "Amont Labs",
    role: "Founder",
    dates: "2026 – present",
    url: "https://amontlabs.com",
    points: [
      "Ravine: isolated computers for agents. Outside the machine, it enforces deterministic controls and captures every disk write and network call in a record the agent cannot alter. Teams get an extensible API to build on instead of engineering and maintaining low-level virtualization and enforcement infrastructure themselves.",
      `LCU: open-source runtime and MCP adapters decoupling Codex computer use for any agent harness (${lcuStars} stars on GitHub).`,
      `Contributions: ${microsandboxBullet} to microsandbox and contributor to libkrun.`,
    ],
    inlineLinks: {
      Ravine: "https://ravine.sh",
      LCU: "https://github.com/amontlabs/lcu",
      microsandbox: "https://github.com/superradcompany/microsandbox",
      libkrun: "https://github.com/libkrun/libkrun",
    },
  },
  {
    org: "Tevm & Guillotine",
    role: "Core contributor",
    dates: "2025 – 2026",
    url: "https://tevm.sh",
    points: [
      `Guillotine: ${guillotineRank} to a high-performance Zig EVM. Built the Zig tracing devtool and BubbleTea disassembly CLI, Go/C/WASM/TypeScript SDK bindings, WASI/WASM builds (guillotine-mini), and hardfork, gas accounting, and execution spec work.`,
      `Tevm: ${tevmRank}. Shipped @tevm/compiler (Solidity and Vyper compilation around Foundry for TypeScript), @tevm/mud (local optimistic updates), @tevm/test-matchers, @tevm/test-node, and core call/debug, tracing, and storage-layout tooling.`,
    ],
    inlineLinks: {
      Guillotine: "https://github.com/evmts/guillotine",
      "guillotine-mini": "https://github.com/evmts/guillotine-mini",
      Tevm: "https://github.com/evmts/tevm",
      "@tevm/compiler": "https://github.com/evmts/compiler/blob/main/libs/compiler/README.md",
      "@tevm/mud":
        "https://github.com/evmts/tevm-monorepo/tree/229177e76eae1d83f687784d9560a3488bbcc503/bundler-packages/mud",
      "@tevm/test-matchers":
        "https://github.com/evmts/tevm-monorepo/tree/main/extensions/test-matchers",
      "@tevm/test-node": "https://github.com/evmts/tevm-monorepo/tree/main/extensions/test-node",
    },
  },
  {
    org: "Primodium",
    role: "Software engineer",
    dates: "2024 – 2025",
    url: "https://primodium.com",
    note: "Backed by Paradigm, a16z Games, and Alliance",
    points: [
      "Owned the sync/indexer and database stack for Primodium v0.11 alongside profiling-driven client rendering optimizations and the public open-source release.",
      "Shipped a Solana DEX indexer stack (Yellowstone gRPC, Hasura, TimescaleDB GraphQL client, server analytics and caching) and contributed across Tub (indexer, dashboard, iOS integration surfaces).",
      "Built reactive-tables (MUD state management for TypeScript and React), a MUD-compatible gasless server, and client, contract, and audit-prep tooling for Primodium Empires.",
    ],
    inlineLinks: {
      "Primodium v0.11": "https://github.com/primodiumxyz/primodium",
      "Solana DEX indexer stack": "https://github.com/primodiumxyz/dex-indexer-stack",
      Tub: "https://github.com/primodiumxyz/tub-ios",
      "reactive-tables": "https://github.com/primodiumxyz/reactive-tables",
      "gasless server": "https://github.com/primodiumxyz/gasless",
      "Primodium Empires": "https://github.com/primodiumxyz/empires",
    },
  },
];
