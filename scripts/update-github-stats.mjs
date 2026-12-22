#!/usr/bin/env node
// Refresh src/data/github-stats.json from the GitHub API (Node 22+, zero dependencies; GITHUB_TOKEN optional).
// Updates LCU stars and 0xpolarzero's contributor rank on tracked repositories.
// Writes the file only when something other than updatedAt changed.
import { readFileSync, writeFileSync } from "node:fs";

const LOGIN = "0xpolarzero";
const FILE = new URL("../src/data/github-stats.json", import.meta.url);
const headers = { Accept: "application/vnd.github+json", "User-Agent": "polarzero.xyz" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const get = async (path) => {
  const response = await fetch(`https://api.github.com/${path}`, { headers });
  if (!response.ok) throw new Error(`${path} ${response.status}`);
  return response.json();
};

const contributorRank = async (repo) => {
  const list = await get(`repos/${repo}/contributors?per_page=100`);
  const filtered = list.filter((c) => c.type !== "Bot" && !c.login.endsWith("[bot]"));
  const index = filtered.findIndex((c) => c.login.toLowerCase() === LOGIN);
  return index === -1 ? null : index + 1;
};

let prev = {};
try {
  prev = JSON.parse(readFileSync(FILE, "utf8"));
} catch {}

const next = {
  lcuStars: prev.lcuStars ?? 2654,
  ranks: {
    microsandbox: prev.ranks?.microsandbox ?? 4,
    guillotine: prev.ranks?.guillotine ?? 2,
    tevm: prev.ranks?.tevm ?? 2,
  },
};

try {
  const repo = await get("repos/amontlabs/lcu");
  if (typeof repo.stargazers_count === "number") next.lcuStars = repo.stargazers_count;
} catch (error) {
  console.error("lcu stars not updated:", error.message);
}

for (const [key, repo] of [
  ["microsandbox", "superradcompany/microsandbox"],
  ["guillotine", "evmts/guillotine"],
  ["tevm", "evmts/tevm"],
]) {
  try {
    next.ranks[key] = await contributorRank(repo);
  } catch (error) {
    console.error(`${key} rank not updated:`, error.message);
  }
}

const strip = ({ updatedAt: _updatedAt, ...rest }) => rest;
if (JSON.stringify(strip(prev)) === JSON.stringify(next)) {
  console.log("github stats unchanged");
} else {
  writeFileSync(
    FILE,
    `${JSON.stringify({ ...next, updatedAt: new Date().toISOString() }, null, 2)}\n`,
  );
  console.log("github stats updated", next);
}
