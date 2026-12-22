import { EDUCATION, OPEN_SOURCE_AND_RESEARCH, PROFILE, WORK } from "@/data/profile";

export const prerender = true;

const renderMarkdown = () => {
  const lines: string[] = [
    `# ${PROFILE.name} (${PROFILE.handle})`,
    "",
    `- Location: ${PROFILE.location}`,
    `- Email: ${PROFILE.email}`,
    `- Website: ${PROFILE.site}`,
    `- Resume PDF: ${PROFILE.site}/pdf`,
    ...PROFILE.links.map((l) => `- ${l.label}: ${l.href}`),
    "",
    "## Summary",
    "",
    ...PROFILE.intro.flatMap((p) => [p, ""]),
    "## Work",
    "",
  ];

  for (const item of WORK) {
    lines.push(`### ${item.org} — ${item.role} (${item.dates})`);
    if (item.note) lines.push(item.note);
    if (item.links?.length) {
      lines.push(item.links.map((l) => `- ${l.label}: ${l.href}`).join("\n"));
    }
    lines.push("");
    for (const point of item.points) lines.push(`- ${point}`);
    lines.push("");
  }

  lines.push("## Selected open source & research", "");
  for (const item of OPEN_SOURCE_AND_RESEARCH) {
    const link = item.href ? ` (${item.href})` : "";
    lines.push(`- **${item.title}** (${item.year})${link}: ${item.summary}`);
  }

  lines.push("", "## Education", "");
  for (const edu of EDUCATION) {
    const detail = edu.detail ? ` — ${edu.detail}` : "";
    lines.push(`- **${edu.degree}**, ${edu.school} (${edu.dates})${detail}`);
  }

  return `${lines.join("\n")}\n`;
};

export function GET() {
  return new Response(renderMarkdown(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
