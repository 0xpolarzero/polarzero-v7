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
  links?: LinkRef[];
  points: string[];
  inlineLinks?: Record<string, string>;
};

export type CompactEntry = {
  title: string;
  year: string;
  summary: string;
  href?: string;
  inlineLinks?: Record<string, string>;
};

export type EducationEntry = {
  degree: string;
  school: string;
  dates: string;
  detail?: string;
  href?: string;
  inlineLinks?: Record<string, string>;
};

export const PROFILE = {
  name: "Antton Lepretre",
  handle: "polarzero",
  githubHandle: "0xpolarzero",
  location: "Paris, France",
  email: "contact@polarzero.xyz",
  site: "https://polarzero.xyz",
  links: [
    { label: "GitHub", href: "https://github.com/0xpolarzero" },
    { label: "X", href: "https://x.com/0xpolarzero" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/antton-lepretre" },
  ] satisfies LinkRef[],
  intro: [
    "Founder of Amont Labs, building Ravine: isolated computers for agents on an opinionated core of deterministic primitives. I also built and maintain LCU (2,600+ stars on GitHub), am among the top contributors to microsandbox, and contribute to libkrun.",
    "Before Amont Labs, I was a core contributor to Guillotine (a high-performance Zig EVM) and Tevm, and a software engineer at Primodium (backed by Paradigm, a16z Games, and Alliance). Almost all of my work is open source.",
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
    links: [
      { label: "amontlabs.com", href: "https://amontlabs.com" },
      { label: "GitHub", href: "https://github.com/amontlabs" },
    ],
    points: [
      "Ravine: isolated Linux and macOS agent computers with outside-the-VM enforcement, off-VM secrets, hash-chained disk and network records, copy-on-write checkpoints and forks, and an extensible core — written in Zig (libkrun, gvproxy) with a native Swift Mac app, deterministic fault simulators, and TLA+ protocol checks.",
      "LCU: open-source runtime and MCP adapters decoupling Codex computer use for any agent harness (2,600+ stars on GitHub).",
      "Upstream: #4 contributor to microsandbox (18+ merged PRs) and contributor to libkrun.",
    ],
    inlineLinks: {
      Ravine: "https://ravine.sh",
      LCU: "https://github.com/amontlabs/lcu",
      microsandbox: "https://github.com/superradcompany/microsandbox",
      libkrun: "https://github.com/libkrun/libkrun",
      gvproxy: "https://github.com/containers/gvisor-tap-vsock",
    },
  },
  {
    org: "Tevm & Guillotine",
    role: "Core contributor",
    dates: "2025 – 2026",
    url: "https://tevm.sh",
    links: [
      { label: "tevm.sh", href: "https://tevm.sh" },
      { label: "GitHub", href: "https://github.com/evmts" },
    ],
    points: [
      "Guillotine: #2 contributor to a high-performance Zig EVM — built the Zig tracing devtool and BubbleTea disassembly CLI, Go/C/WASM/TypeScript SDK bindings, WASI/WASM builds (guillotine-mini), and hardfork, gas accounting, and execution spec work.",
      "Tevm: #2 human contributor — shipped @tevm/compiler (Solidity and Vyper compilation around Foundry for TypeScript), @tevm/mud (local optimistic updates), @tevm/test-matchers, @tevm/test-node, and core call/debug, tracing, and storage-layout tooling.",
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
    links: [
      { label: "primodium.com", href: "https://primodium.com" },
      { label: "GitHub", href: "https://github.com/primodiumxyz" },
    ],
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

export const OPEN_SOURCE_AND_RESEARCH: CompactEntry[] = [
  {
    title: "evmstate",
    year: "2025",
    href: "https://github.com/polareth/evmstate",
    summary:
      "TypeScript library tracing local or live EVM transactions and labeling storage diffs with semantic context (Tevm, Whatsabi).",
  },
  {
    title: "savvy",
    year: "2024",
    href: "https://github.com/polareth/savvy",
    summary:
      "Browser tool to fork L1/L2 EVM chains, tweak network conditions, and simulate transactions and gas usage.",
  },
  {
    title: "EVM gas benchmarks",
    year: "2024",
    href: "https://github.com/0xpolarzero/gas-metering-comparison",
    summary:
      "Cross-validated gas metering across Foundry, Hardhat, and Tevm against live execution, plus ERC-20/721/1155 airdrop benchmarks.",
  },
  {
    title: "EVM security & formal verification",
    year: "2023",
    href: "https://github.com/0xpolarzero/storage-collision-formal-verification",
    summary:
      "Storage-collision formal verification and fuzzing suites using Foundry, Halmos, and Certora (storage-collision, ERC1155A), plus Secureum Glider workshops.",
    inlineLinks: {
      ERC1155A: "https://github.com/0xpolarzero/superform-erc1155a-fuzzing/",
      Glider: "https://glide.r.xyz",
    },
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    degree: "Master in Music & Music Production",
    school: "SAE Institute, Paris",
    dates: "2020 – 2022",
    detail: "Master's thesis on spatial audio in virtual worlds.",
    inlineLinks: {
      "Master's thesis":
        "https://polarzero.notion.site/M-moire-de-M2-Antton-Lepretre-51e31e37f8124a09a948322dac59a124",
    },
  },
  {
    degree: "Bachelor in Music & Sound Engineering",
    school: "Université Gustave Eiffel, Paris",
    dates: "2019 – 2020",
  },
  {
    degree: "BTS Audiovisual Production (Sound Engineering)",
    school: "Lycée Suger, Paris",
    dates: "2017 – 2019",
  },
];
