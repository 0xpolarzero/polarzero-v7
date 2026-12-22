import PDFDocument from "pdfkit";

import { PROFILE, WORK } from "@/data/profile";

const PAGE = {
  size: "A4" as const,
  width: 595.28,
  height: 841.89,
  marginX: 48,
  marginY: 46,
};

const CONTENT_WIDTH = PAGE.width - PAGE.marginX * 2;

const COLOR = {
  ink: "#111111",
  body: "#333333",
  muted: "#6b6b6b",
  rule: "#d8d8d5",
};

type PdfDoc = InstanceType<typeof PDFDocument>;

const drawRule = (doc: PdfDoc, y: number) => {
  doc
    .save()
    .moveTo(PAGE.marginX, y)
    .lineTo(PAGE.width - PAGE.marginX, y)
    .lineWidth(0.6)
    .strokeColor(COLOR.rule)
    .stroke()
    .restore();
};

const drawSectionTitle = (doc: PdfDoc, label: string, y: number): number => {
  drawRule(doc, y);
  const titleY = y + 10;
  doc
    .font("Courier")
    .fontSize(8)
    .fillColor(COLOR.muted)
    .text(label.toUpperCase(), PAGE.marginX, titleY, {
      characterSpacing: 0.9,
      lineBreak: false,
    });
  return titleY + 18;
};

export const generateProfilePdf = (): Promise<Buffer> =>
  new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: PAGE.size,
      margins: {
        top: PAGE.marginY,
        bottom: PAGE.marginY,
        left: PAGE.marginX,
        right: PAGE.marginX,
      },
      bufferPages: true,
      info: {
        Title: `${PROFILE.name} (${PROFILE.handle})`,
        Author: PROFILE.name,
        Subject: "Software engineering and founder resume",
      },
    });

    const chunks: Buffer[] = [];
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    let y = PAGE.marginY;

    // Header
    doc.font("Helvetica-Bold").fontSize(20).fillColor(COLOR.ink);
    const nameWidth = doc.widthOfString(PROFILE.name);
    doc.text(PROFILE.name, PAGE.marginX, y, { lineBreak: false });

    doc
      .font("Helvetica")
      .fontSize(12)
      .fillColor(COLOR.muted)
      .text(`(${PROFILE.handle})`, PAGE.marginX + nameWidth + 7, y + 6, { lineBreak: false });

    doc
      .font("Courier")
      .fontSize(9)
      .fillColor(COLOR.muted)
      .text(PROFILE.location, PAGE.marginX, y + 8, {
        width: CONTENT_WIDTH,
        align: "right",
        lineBreak: false,
      });

    y += 28;

    // Contact links row
    const contactItems = [
      { label: PROFILE.email, href: `mailto:${PROFILE.email}` },
      { label: "polarzero.xyz", href: "https://polarzero.xyz" },
      { label: "amontlabs.com", href: "https://amontlabs.com" },
      { label: "github.com/0xpolarzero", href: "https://github.com/0xpolarzero" },
      {
        label: "linkedin.com/in/antton-lepretre",
        href: "https://www.linkedin.com/in/antton-lepretre",
      },
    ];

    doc.font("Helvetica").fontSize(8.6);
    let x = PAGE.marginX;
    for (let i = 0; i < contactItems.length; i++) {
      const item = contactItems[i];
      if (i > 0) {
        const sep = "  ·  ";
        doc.fillColor(COLOR.muted).text(sep, x, y, { lineBreak: false });
        x += doc.widthOfString(sep);
      }
      const w = doc.widthOfString(item.label);
      doc.fillColor(COLOR.ink).text(item.label, x, y, { lineBreak: false });
      doc.link(x, y - 1, w, 12, item.href);
      x += w;
    }

    y += 20;
    drawRule(doc, y);
    y += 14;

    // Intro paragraphs
    doc.font("Helvetica").fontSize(9.8).fillColor(COLOR.body);
    for (let i = 0; i < PROFILE.intro.length; i++) {
      const text = PROFILE.intro[i];
      const h = doc.heightOfString(text, { width: CONTENT_WIDTH, lineGap: 2.8 });
      doc.text(text, PAGE.marginX, y, { width: CONTENT_WIDTH, lineGap: 2.8 });
      y += h + (i === 0 ? 8 : 16);
    }

    // Work section
    y = drawSectionTitle(doc, "Work", y);

    for (let idx = 0; idx < WORK.length; idx++) {
      const item = WORK[idx];

      doc.font("Helvetica-Bold").fontSize(11).fillColor(COLOR.ink);
      const orgW = doc.widthOfString(item.org);
      doc.text(item.org, PAGE.marginX, y, { lineBreak: false });
      if (item.url) doc.link(PAGE.marginX, y - 1, orgW, 14, item.url);

      doc
        .font("Helvetica")
        .fontSize(9.8)
        .fillColor(COLOR.muted)
        .text(` · ${item.role}`, PAGE.marginX + orgW, y + 1, { lineBreak: false });

      doc
        .font("Courier")
        .fontSize(8.8)
        .fillColor(COLOR.muted)
        .text(item.dates, PAGE.marginX, y + 1.8, {
          width: CONTENT_WIDTH,
          align: "right",
          lineBreak: false,
        });

      y += 16;

      if (item.note) {
        doc
          .font("Helvetica")
          .fontSize(9)
          .fillColor(COLOR.muted)
          .text(item.note, PAGE.marginX, y, { width: CONTENT_WIDTH });
        y += 14;
      }

      const bulletIndent = 12;
      const bulletWidth = CONTENT_WIDTH - bulletIndent;
      doc.font("Helvetica").fontSize(9.5).fillColor(COLOR.body);
      for (const point of item.points) {
        doc.fillColor(COLOR.muted).text("–", PAGE.marginX, y, { lineBreak: false });
        const h = doc.heightOfString(point, { width: bulletWidth, lineGap: 2.4 });
        doc
          .fillColor(COLOR.body)
          .text(point, PAGE.marginX + bulletIndent, y, { width: bulletWidth, lineGap: 2.4 });
        y += h + 5.5;
      }

      y += idx < WORK.length - 1 ? 14 : 6;
    }

    doc.end();
  });
