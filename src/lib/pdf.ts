import PDFDocument from "pdfkit";

import { EDUCATION, OPEN_SOURCE_AND_RESEARCH, PROFILE, WORK } from "@/data/profile";

const PAGE = {
  size: "A4" as const,
  width: 595.28,
  height: 841.89,
  marginX: 40,
  marginY: 36,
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
  const titleY = y + 8;
  doc
    .font("Courier")
    .fontSize(7.5)
    .fillColor(COLOR.muted)
    .text(label.toUpperCase(), PAGE.marginX, titleY, {
      characterSpacing: 0.8,
      lineBreak: false,
    });
  return titleY + 15;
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
        Title: `${PROFILE.name} (${PROFILE.handle}) — Resume`,
        Author: PROFILE.name,
        Subject: "Software engineering & founder resume",
      },
    });

    const chunks: Buffer[] = [];
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    let y = PAGE.marginY;

    // Header
    doc.font("Helvetica-Bold").fontSize(18).fillColor(COLOR.ink);
    const nameWidth = doc.widthOfString(PROFILE.name);
    doc.text(PROFILE.name, PAGE.marginX, y, { lineBreak: false });

    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor(COLOR.muted)
      .text(`(${PROFILE.handle})`, PAGE.marginX + nameWidth + 7, y + 5, { lineBreak: false });

    doc
      .font("Courier")
      .fontSize(8.5)
      .fillColor(COLOR.muted)
      .text(PROFILE.location, PAGE.marginX, y + 7, {
        width: CONTENT_WIDTH,
        align: "right",
        lineBreak: false,
      });

    y += 24;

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

    doc.font("Helvetica").fontSize(8.3);
    let x = PAGE.marginX;
    for (let i = 0; i < contactItems.length; i++) {
      const item = contactItems[i];
      if (i > 0) {
        const sep = "  ·  ";
        doc.fillColor(COLOR.muted).text(sep, x, y, { lineBreak: false });
        x += doc.widthOfString(sep);
      }
      const w = doc.widthOfString(item.label);
      doc.fillColor(COLOR.ink).text(item.label, x, y, {
        lineBreak: false,
      });
      doc.link(x, y - 1, w, 11, item.href);
      x += w;
    }

    y += 18;
    drawRule(doc, y);
    y += 11;

    // Intro paragraphs
    doc.font("Helvetica").fontSize(9).fillColor(COLOR.body);
    for (let i = 0; i < PROFILE.intro.length; i++) {
      const text = PROFILE.intro[i];
      const h = doc.heightOfString(text, { width: CONTENT_WIDTH, lineGap: 2.2 });
      doc.text(text, PAGE.marginX, y, { width: CONTENT_WIDTH, lineGap: 2.2 });
      y += h + (i === 0 ? 6 : 12);
    }

    // Work section
    y = drawSectionTitle(doc, "Work", y);

    for (let idx = 0; idx < WORK.length; idx++) {
      const item = WORK[idx];

      doc.font("Helvetica-Bold").fontSize(10).fillColor(COLOR.ink);
      const orgW = doc.widthOfString(item.org);
      doc.text(item.org, PAGE.marginX, y, { lineBreak: false });
      if (item.url) doc.link(PAGE.marginX, y - 1, orgW, 13, item.url);

      const roleText = item.note ? ` — ${item.role}  (${item.note})` : ` — ${item.role}`;
      doc
        .font("Helvetica")
        .fontSize(9)
        .fillColor(COLOR.muted)
        .text(roleText, PAGE.marginX + orgW, y + 0.8, { lineBreak: false });

      doc
        .font("Courier")
        .fontSize(8.2)
        .fillColor(COLOR.muted)
        .text(item.dates, PAGE.marginX, y + 1.5, {
          width: CONTENT_WIDTH,
          align: "right",
          lineBreak: false,
        });

      y += 14;

      const bulletIndent = 10;
      const bulletWidth = CONTENT_WIDTH - bulletIndent;
      doc.font("Helvetica").fontSize(8.7).fillColor(COLOR.body);
      for (const point of item.points) {
        doc.fillColor(COLOR.muted).text("–", PAGE.marginX, y, { lineBreak: false });
        const h = doc.heightOfString(point, { width: bulletWidth, lineGap: 1.8 });
        doc
          .fillColor(COLOR.body)
          .text(point, PAGE.marginX + bulletIndent, y, { width: bulletWidth, lineGap: 1.8 });
        y += h + 3.5;
      }

      y += idx < WORK.length - 1 ? 8 : 6;
    }

    // Open source & research
    y = drawSectionTitle(doc, "Selected open source & research", y);

    for (const item of OPEN_SOURCE_AND_RESEARCH) {
      doc.font("Helvetica-Bold").fontSize(8.8).fillColor(COLOR.ink);
      const titleW = doc.widthOfString(item.title);
      doc.text(item.title, PAGE.marginX, y, { lineBreak: false });
      if (item.href) doc.link(PAGE.marginX, y - 1, titleW, 11, item.href);

      doc
        .font("Courier")
        .fontSize(8)
        .fillColor(COLOR.muted)
        .text(item.year, PAGE.marginX, y + 0.8, {
          width: CONTENT_WIDTH,
          align: "right",
          lineBreak: false,
        });

      y += 12;
      doc.font("Helvetica").fontSize(8.5).fillColor(COLOR.body);
      const h = doc.heightOfString(item.summary, { width: CONTENT_WIDTH - 36, lineGap: 1.5 });
      doc.text(item.summary, PAGE.marginX, y, { width: CONTENT_WIDTH - 36, lineGap: 1.5 });
      y += h + 5.5;
    }

    y += 5;

    // Education
    y = drawSectionTitle(doc, "Education", y);

    for (const edu of EDUCATION) {
      doc.font("Helvetica-Bold").fontSize(8.8).fillColor(COLOR.ink);
      const degW = doc.widthOfString(edu.degree);
      doc.text(edu.degree, PAGE.marginX, y, { lineBreak: false });

      doc
        .font("Helvetica")
        .fontSize(8.7)
        .fillColor(COLOR.muted)
        .text(` — ${edu.school}`, PAGE.marginX + degW, y, { lineBreak: false });

      doc
        .font("Courier")
        .fontSize(8)
        .fillColor(COLOR.muted)
        .text(edu.dates, PAGE.marginX, y + 0.8, {
          width: CONTENT_WIDTH,
          align: "right",
          lineBreak: false,
        });

      y += 13;
      if (edu.detail) {
        doc.font("Helvetica").fontSize(8.4).fillColor(COLOR.body);
        const h = doc.heightOfString(edu.detail, { width: CONTENT_WIDTH - 46, lineGap: 1.4 });
        doc.text(edu.detail, PAGE.marginX, y, { width: CONTENT_WIDTH - 46, lineGap: 1.4 });
        y += h + 4;
      }
    }

    doc.end();
  });
