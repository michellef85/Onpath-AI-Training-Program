import { jsPDF } from 'jspdf';
import {
  COURSE_MODULES,
  ENTERPRISE_DEPARTMENTS,
  GOVERNANCE_PILLARS,
  HERO_PLATE,
  PROGRAMME_METRICS,
} from '../data/curriculum';

async function loadImageAsDataUrl(src: string): Promise<string | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Failed to read image'));
        }
      };
      reader.onerror = () => reject(new Error('Image reader error'));
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function downloadBrochurePdf(): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;

  const NAVY: [number, number, number] = [14, 23, 38];
  const BRASS: [number, number, number] = [197, 160, 89];
  const DARK_BRASS: [number, number, number] = [125, 94, 36];
  const PAPER: [number, number, number] = [250, 248, 243];
  const INK: [number, number, number] = [24, 32, 44];
  const MUTED: [number, number, number] = [91, 100, 114];
  const BORDER: [number, number, number] = [222, 215, 200];

  const drawFooter = (pageNum: number) => {
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text('ONPATH LEARNING SOLUTIONS  ·  APPLIED ARTIFICIAL INTELLIGENCE', margin, pageHeight - 8);
    doc.text(`050 128 8593  ·  Page ${pageNum}`, pageWidth - margin, pageHeight - 8, {
      align: 'right',
    });
  };

  // --- PAGE 1: COVER & OVERVIEW ---
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 168, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...BRASS);
  doc.text('ONPATH LEARNING SOLUTIONS  ·  COURSE CATALOGUE', margin, 22);

  doc.setFont('times', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(255, 255, 255);
  doc.text('Applied Artificial', margin, 40);
  doc.text('Intelligence', margin, 52);

  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.setTextColor(...BRASS);
  doc.text('Learn it. Apply it. Build with it.', margin, 62);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(210, 216, 226);
  const heroDesc = doc.splitTextToSize(
    'A concise, practical 8-week curriculum guiding professionals from foundational neural architectures and structured prompting to full-stack AI applications, Model Context Protocol integrations, and enterprise agentic workflows.',
    contentWidth
  );
  doc.text(heroDesc, margin, 72);

  const heroDataUrl = await loadImageAsDataUrl(HERO_PLATE.src);
  if (heroDataUrl) {
    doc.setDrawColor(...BRASS);
    doc.setLineWidth(0.35);
    doc.rect(margin, 92, contentWidth, 66);
    doc.addImage(heroDataUrl, 'JPEG', margin + 1, 93, contentWidth - 2, 64);
  }

  // Programme at a Glance below cover band
  doc.setFillColor(...PAPER);
  doc.rect(0, 168, pageWidth, pageHeight - 168, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...DARK_BRASS);
  doc.text('PROGRAMME AT A GLANCE', margin, 182);

  const colW = contentWidth / 2;
  PROGRAMME_METRICS.forEach((metric, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = margin + col * colW;
    const y = 188 + row * 24;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...BORDER);
    doc.rect(x, y, colW - 4, 20, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(metric.label.toUpperCase(), x + 4, y + 6);

    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...NAVY);
    doc.text(metric.value, x + 4, y + 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(metric.detail, x + 4, y + 17.5);
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...DARK_BRASS);
  doc.text('HOW THE PROGRAMME WORKS', margin, 245);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  const howCopy = doc.splitTextToSize(
    'Each week combines a focused 2-hour live instructor session with 2–3 hours of guided practice. Learners build tangible deliverables every week—from structured system prompts and executive KPI dashboards to deployed full-stack apps and automated workflows—culminating in an end-to-end business capstone.',
    contentWidth
  );
  doc.text(howCopy, margin, 252);
  drawFooter(1);

  // --- MODULE PAGES (2 modules per page for crisp concise brochure layout) ---
  const imageCache = new Map<string, string | null>();
  await Promise.all(
    COURSE_MODULES.map(async (mod) => {
      if (mod.plate.kind === 'image') {
        const dataUrl = await loadImageAsDataUrl(mod.plate.src);
        imageCache.set(mod.id, dataUrl);
      }
    })
  );

  let currentPage = 1;

  for (let i = 0; i < COURSE_MODULES.length; i += 2) {
    doc.addPage();
    currentPage += 1;
    doc.setFillColor(...PAPER);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    const pair = COURSE_MODULES.slice(i, i + 2);
    pair.forEach((mod, slotIdx) => {
      const topY = slotIdx === 0 ? 16 : 146;

      // Module Kicker & Deliverable
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...DARK_BRASS);
      doc.text(`${mod.weekLabel.toUpperCase()}  ·  ${mod.topicsLabel.toUpperCase()}`, margin, topY);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...MUTED);
      doc.text(`Deliverable: ${mod.deliverable}`, pageWidth - margin, topY, { align: 'right' });

      // Title
      doc.setFont('times', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(...NAVY);
      doc.text(mod.title, margin, topY + 7);

      // Summary
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...MUTED);
      const summaryLines = doc.splitTextToSize(mod.summary, contentWidth);
      doc.text(summaryLines, margin, topY + 13);

      const bodyStartY = topY + 13 + summaryLines.length * 4 + 3;

      // Left column: Visual Plate (image or schematic summary) + Frameworks
      const leftW = 62;
      const rightX = margin + leftW + 7;
      const rightW = contentWidth - leftW - 7;

      const imgData = imageCache.get(mod.id);
      if (imgData) {
        doc.setDrawColor(...BORDER);
        doc.setFillColor(255, 255, 255);
        doc.rect(margin, bodyStartY, leftW, 44, 'FD');
        doc.addImage(imgData, 'JPEG', margin + 1, bodyStartY + 1, leftW - 2, 42);
      } else {
        doc.setFillColor(...NAVY);
        doc.rect(margin, bodyStartY, leftW, 44, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(...BRASS);
        doc.text(mod.plate.plateNumber.toUpperCase(), margin + 4, bodyStartY + 8);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(255, 255, 255);
        const capLines = doc.splitTextToSize(mod.plate.caption, leftW - 8);
        doc.text(capLines, margin + 4, bodyStartY + 15);
      }

      // Frameworks Box below image
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...DARK_BRASS);
      doc.text('CORE FRAMEWORKS', margin, bodyStartY + 50);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...INK);
      mod.coreFrameworks.forEach((fw, fIdx) => {
        const fwText = doc.splitTextToSize(`/ ${fw}`, leftW);
        doc.text(fwText[0], margin, bodyStartY + 55 + fIdx * 4.5);
      });

      // Right column: Key Learning Outcomes
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...NAVY);
      doc.text('KEY LEARNING OUTCOMES', rightX, bodyStartY + 3);
      doc.setDrawColor(...BORDER);
      doc.line(rightX, bodyStartY + 5, pageWidth - margin, bodyStartY + 5);

      let loY = bodyStartY + 10;
      mod.learningOutcomes.forEach((lo) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(...DARK_BRASS);
        doc.text(lo.code, rightX, loY);

        doc.setTextColor(...NAVY);
        doc.text(lo.headline, rightX + 13, loY);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(...MUTED);
        const descLines = doc.splitTextToSize(lo.description, rightW - 13);
        doc.text(descLines, rightX + 13, loY + 3.8);
        loY += 4.5 + descLines.length * 3.5 + 2;
      });

      // Guided Lab box
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...BORDER);
      const labLines = doc.splitTextToSize(`Lab: ${mod.practicalLab}`, rightW - 6);
      const labH = labLines.length * 3.8 + 5;
      doc.rect(rightX, loY + 1, rightW, labH, 'FD');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...INK);
      doc.text(labLines, rightX + 3, loY + 5.2);

      if (slotIdx === 0) {
        doc.setDrawColor(...BORDER);
        doc.line(margin, 138, pageWidth - margin, 138);
      }
    });

    drawFooter(currentPage);
  }

  // --- FINAL PAGE: ENTERPRISE BLUEPRINTS, CAPSTONE & ADMISSIONS ---
  doc.addPage();
  currentPage += 1;
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageWidth, 128, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...BRASS);
  doc.text('ENTERPRISE AI USE CASES & CAPSTONE SYNTHESIS', margin, 20);

  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('Five Business Segments. One End-to-End Solution.', margin, 30);

  let deptY = 40;
  ENTERPRISE_DEPARTMENTS.forEach((dept) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...BRASS);
    doc.text(dept.department.toUpperCase(), margin, deptY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(220, 226, 234);
    doc.text(dept.applications.join('  ·  '), margin + 40, deptY, {
      maxWidth: contentWidth - 40,
    });
    deptY += 12;
  });

  // Capstone box inside navy block
  doc.setDrawColor(...BRASS);
  doc.rect(margin, 102, contentWidth, 18);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...BRASS);
  doc.text('FINAL CAPSTONE REQUIREMENT', margin + 4, 108);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(
    'Unite at least three programme skills (e.g., RAG Assistant + Interactive Dashboard + Automated Workflow) and present problem framing, live demo, and ROI.',
    margin + 4,
    114,
    { maxWidth: contentWidth - 8 }
  );

  // Lower half: Governance & Contact
  doc.setFillColor(...PAPER);
  doc.rect(0, 128, pageWidth, pageHeight - 128, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...DARK_BRASS);
  doc.text('FIVE PILLARS OF RESPONSIBLE AI GOVERNANCE', margin, 144);

  let govY = 152;
  GOVERNANCE_PILLARS.forEach((pillar) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...NAVY);
    doc.text(`${pillar.index}. ${pillar.title}`, margin, govY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text(pillar.description, margin + 52, govY, { maxWidth: contentWidth - 52 });
    govY += 12;
  });

  // Admissions Banner
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...BORDER);
  doc.rect(margin, 224, contentWidth, 34, 'FD');
  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(...NAVY);
  doc.text('Ready to Apply AI with Confidence?', margin + 6, 236);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...MUTED);
  doc.text(
    'For cohort schedules, syllabus briefings, or corporate team training enquiries:',
    margin + 6,
    244
  );
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...DARK_BRASS);
  doc.text('OnPath Learning Solutions  ·  Tel / WhatsApp: 050 128 8593', margin + 6, 252);

  drawFooter(currentPage);

  doc.save('OnPath-Applied-AI-Course-Catalogue.pdf');
}
