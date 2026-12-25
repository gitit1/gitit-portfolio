// Writes public/files/resume-gitit-regev.docx from the same data the site shows,
// so the CV can't drift from the page. Run `npm run generate:cv` after editing src/data.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import {
  AlignmentType, BorderStyle, Document, ExternalHyperlink, LevelFormat, Packer, Paragraph, TabStopType, TextRun,
} from 'docx';
import { profile } from '../src/data/profile.ts';
import { experiences } from '../src/data/experience.ts';
import { portfolioContent } from '../src/data/portfolio-content.ts';
import { capabilities } from '../src/data/skills.ts';
import { education, earlierRoles, languages } from '../src/data/education.ts';

const INK = '1B2233';
const MUTED = '5A6478';
const ACCENT = '3D47B8';
const RIGHT = 10000;

const heading = (text: string) =>
  new Paragraph({
    keepNext: true,
    spacing: { before: 130, after: 50 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 3 } },
    children: [new TextRun({ text, bold: true, size: 25, color: ACCENT })],
  });
const row = (left: string, sub: string, right: string) =>
  new Paragraph({
    keepNext: true,
    spacing: { before: 60, after: 20 },
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
    children: [
      new TextRun({ text: left, bold: true }),
      new TextRun({ text: sub ? `, ${sub}` : '' }),
      new TextRun({ text: `\t${right}`, color: MUTED }),
    ],
  });
const bullet = (text: string) =>
  new Paragraph({ numbering: { reference: 'dots', level: 0 }, spacing: { after: 20 }, children: [new TextRun(text)] });
const text = (value: string) => new Paragraph({ spacing: { after: 60 }, children: [new TextRun(value)] });
const link = (label: string, href: string) =>
  new ExternalHyperlink({ link: href, children: [new TextRun({ text: label, color: ACCENT })] });
const dot = () => new TextRun({ text: '   |   ', color: MUTED });

const doc = new Document({
  creator: profile.name,
  title: `${profile.name}, ${profile.title}`,
  styles: { default: { document: { run: { font: 'Calibri', size: 20, color: INK } } } },
  numbering: {
    config: [{
      reference: 'dots',
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 320, hanging: 200 } } },
      }],
    }],
  },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 560, bottom: 450, left: 950, right: 950 } } },
    children: [
      new Paragraph({ children: [new TextRun({ text: profile.name, bold: true, size: 46 })] }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: `${profile.title} | Full-stack and AI-first development`, size: 24, color: ACCENT })],
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [
          new TextRun({ text: 'Rishon LeZion, Israel', color: MUTED }), dot(),
          link(profile.email, profile.links.email.href), dot(),
          link('LinkedIn', profile.links.linkedin.href), dot(),
          link('gititregev.com', profile.site.origin),
        ],
      }),
      text(profile.summary),
      heading('Experience'),
      ...experiences.flatMap((exp) => [row(exp.role, exp.company, exp.period), ...exp.bullets.map(bullet)]),
      heading('Selected projects'),
      ...portfolioContent.map((p) => bullet(`${p.name} (${p.year}): ${p.tagline} ${p.stateLabel}.`)),
      heading('Skills'),
      text('React, TypeScript, JavaScript, Node.js, SCSS, PostgreSQL, SQLite, MongoDB, Docker'),
      text(capabilities.filter((c) => c.group === 'ai').map((c) => c.name).join(', ')),
      heading('Education and earlier roles'),
      ...education.flatMap((e) => [row(e.degree, e.school, e.period), ...(e.note ? [text(e.note)] : [])]),
      ...earlierRoles.map(bullet),
      text(`Languages: ${languages}`),
    ],
  }],
});

const out = fileURLToPath(new URL('../public/files/resume-gitit-regev.docx', import.meta.url));
await writeFile(out, await Packer.toBuffer(doc));
// eslint-disable-next-line no-console
console.log(`Wrote ${out}`);
