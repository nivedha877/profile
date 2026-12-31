import { RESUME_DATA } from '../data/resumeData';

const escapePdfText = (str) =>
  String(str)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');

const wrapText = (text, maxChars) => {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
};

/**
 * Generates a clean, ATS-parseable, selectable-text PDF 1.4 document
 * without external dependencies.
 */
export const downloadResumePdf = () => {
  const pageW = 595; // A4 pt
  const pageH = 842;
  const marginX = 46;

  const pages = [[]];
  let y = pageH - 50;

  const currentStream = () => pages[pages.length - 1];

  const ensureSpace = (needed) => {
    if (y - needed < 46) {
      pages.push([]);
      y = pageH - 48;
    }
  };

  const drawText = (text, x, yPos, font = 'F1', size = 10, rgb = '0.12 0.16 0.23') => {
    currentStream().push(
      `BT /${font} ${size} Tf ${rgb} rg 1 0 0 1 ${x.toFixed(2)} ${yPos.toFixed(2)} Tm (${escapePdfText(
        text
      )}) Tj ET`
    );
  };

  const drawLine = (x1, y1, x2, y2, width = 0.75, rgb = '0.80 0.84 0.88') => {
    currentStream().push(
      `q ${width} w ${rgb} RG ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S Q`
    );
  };

  const addSectionHeader = (title) => {
    ensureSpace(36);
    y -= 10;
    drawText(title.toUpperCase(), marginX, y, 'F2', 10.5, '0.12 0.23 0.54');
    y -= 5;
    drawLine(marginX, y, pageW - marginX, y);
    y -= 15;
  };

  // Header
  drawText(RESUME_DATA.name, marginX, y, 'F2', 20, '0.06 0.09 0.16');
  y -= 17;
  drawText(RESUME_DATA.title, marginX, y, 'F1', 11, '0.20 0.25 0.33');
  y -= 15;
  drawText(
    `${RESUME_DATA.contact.email}  |  ${RESUME_DATA.contact.github}  |  ${RESUME_DATA.contact.portfolio}`,
    marginX,
    y,
    'F1',
    9,
    '0.28 0.33 0.41'
  );
  y -= 10;

  // Professional Summary
  addSectionHeader('Professional Summary');
  const summaryLines = wrapText(RESUME_DATA.summary, 94);
  for (const line of summaryLines) {
    ensureSpace(14);
    drawText(line, marginX, y, 'F1', 9.5);
    y -= 13.5;
  }

  // Work Experience
  addSectionHeader('Work Experience');
  for (const exp of RESUME_DATA.experience) {
    ensureSpace(44);
    drawText(`${exp.role} - ${exp.company}`, marginX, y, 'F2', 10, '0.06 0.09 0.16');
    drawText(exp.period, pageW - marginX - 36, y, 'F1', 9, '0.39 0.45 0.55');
    y -= 14;
    for (const item of exp.highlights) {
      const lines = wrapText(`- ${item}`, 90);
      for (const line of lines) {
        ensureSpace(13);
        drawText(line, marginX + 8, y, 'F1', 9.2);
        y -= 13;
      }
    }
    y -= 4;
  }

  // Key Projects
  addSectionHeader('Key Projects');
  for (const proj of RESUME_DATA.projects) {
    ensureSpace(42);
    drawText(`${proj.name}  (${proj.tech})`, marginX, y, 'F2', 9.8, '0.06 0.09 0.16');
    y -= 13;
    for (const bullet of proj.bullets) {
      const full = proj.link ? `- ${bullet} [${proj.link}]` : `- ${bullet}`;
      const lines = wrapText(full, 90);
      for (const line of lines) {
        ensureSpace(13);
        drawText(line, marginX + 8, y, 'F1', 9.1);
        y -= 12.5;
      }
    }
    y -= 4;
  }

  // Technical Skills
  addSectionHeader('Technical Skills');
  for (const group of RESUME_DATA.skills) {
    ensureSpace(16);
    drawText(`${group.category}: ${group.items.join(', ')}`, marginX, y, 'F1', 9.3);
    y -= 14;
  }

  // Education
  addSectionHeader('Education');
  for (const edu of RESUME_DATA.education) {
    ensureSpace(28);
    drawText(edu.degree, marginX, y, 'F2', 9.8, '0.06 0.09 0.16');
    y -= 13;
    drawText(edu.institution, marginX, y, 'F1', 9.3, '0.20 0.25 0.33');
    y -= 14;
  }

  // Build PDF objects
  const objects = [];
  const addObj = (content) => {
    objects.push(content);
    return objects.length;
  };

  const catalogId = addObj(''); // placeholder 1
  const pagesId = addObj(''); // placeholder 2
  const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  const pageIds = [];
  for (const streamLines of pages) {
    const streamStr = streamLines.join('\n');
    const contentId = addObj(
      `<< /Length ${streamStr.length} >>\nstream\n${streamStr}\nendstream`
    );
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds
    .map((id) => `${id} 0 R`)
    .join(' ')}] /Count ${pageIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((obj, idx) => {
    offsets.push(pdf.length);
    pdf += `${idx + 1} 0 obj\n${obj}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Nivedha_S_Resume.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
