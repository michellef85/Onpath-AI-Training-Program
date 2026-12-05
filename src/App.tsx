import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Database, Download } from 'lucide-react';
import {
  COURSE_MODULES,
  ENTERPRISE_DEPARTMENTS,
  GOVERNANCE_PILLARS,
  HERO_PLATE,
  PROGRAMME_METRICS,
} from './data/curriculum';
import { ModuleSpread } from './components/ModuleSpread';
import { ResilientPlateImage } from './components/ResilientPlateImage';
import { EnquiryForm } from './components/EnquiryForm';
import { AdminEnquiriesPanel } from './components/AdminEnquiriesPanel';
import { WhatsAppButton } from './components/WhatsAppButton';
import { downloadBrochurePdf } from './utils/exportBrochurePdf';

type MonthFilter = 'all' | 1 | 2;
type CatalogueMode = 'full' | 'focused';

export default function App() {
  const [monthFilter, setMonthFilter] = useState<MonthFilter>('all');
  const [catalogueMode, setCatalogueMode] = useState<CatalogueMode>('full');
  const [focusedWeek, setFocusedWeek] = useState<number>(1);
  const [exportingPdf, setExportingPdf] = useState<boolean>(false);
  const [showAdminPanel, setShowAdminPanel] = useState<boolean>(false);

  const handleDownloadBrochure = async () => {
    if (exportingPdf) return;
    setExportingPdf(true);
    try {
      await downloadBrochurePdf();
    } finally {
      setExportingPdf(false);
    }
  };

  const visibleModules = useMemo(() => {
    if (monthFilter === 'all') return COURSE_MODULES;
    return COURSE_MODULES.filter((mod) => mod.month === monthFilter);
  }, [monthFilter]);

  const activeFocusedModule = useMemo(
    () => COURSE_MODULES.find((mod) => mod.week === focusedWeek) ?? COURSE_MODULES[0],
    [focusedWeek]
  );

  const handleSelectWeekFromIndex = (week: number, moduleId: string) => {
    setFocusedWeek(week);
    if (catalogueMode === 'full') {
      const targetMonth = week <= 4 ? 1 : 2;
      if (monthFilter !== 'all' && monthFilter !== targetMonth) {
        setMonthFilter('all');
      }
      requestAnimationFrame(() => {
        const el = document.getElementById(moduleId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      const target = document.getElementById('curriculum-reader');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#18202C]">
      {/* Top Bar — 3-Zone Editorial Header */}
      <header className="md:sticky md:top-0 z-30 border-b border-[#DED7C8] bg-[#FAF8F3]/95 backdrop-blur-sm no-print">
        <div className="mx-auto max-w-[1200px] px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#0E1726] whitespace-nowrap shrink-0"
          >
            OnPath Learning Solutions
          </a>

          <nav
            aria-label="Catalogue sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5362]"
          >
            <a
              href="#overview"
              className="hover:text-[#0E1726] transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#curriculum"
              className="hover:text-[#0E1726] transition-colors whitespace-nowrap shrink-0"
            >
              Curriculum
            </a>
            <a
              href="#enterprise"
              className="hover:text-[#0E1726] transition-colors whitespace-nowrap shrink-0"
            >
              Enterprise
            </a>
            <a
              href="#enquiries"
              className="hover:text-[#0E1726] transition-colors whitespace-nowrap shrink-0"
            >
              Enquiries
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadBrochure}
              disabled={exportingPdf}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#0E1726] text-[#FAF8F3] hover:bg-[#1B2A42] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{exportingPdf ? 'Preparing PDF...' : 'Download Brochure'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Cover Spread */}
        <section className="bg-[#0E1726] text-[#FAF8F3] border-b border-[#253247]">
          <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#C5A059]">
                    <span>Course Catalogue</span>
                    <span aria-hidden="true">·</span>
                    <span>8-Week Programme</span>
                    <span aria-hidden="true">·</span>
                    <span>14 Core Topics</span>
                  </div>

                  <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-white">
                    Applied Artificial Intelligence
                  </h1>

                  <p className="mt-4 font-serif italic text-xl text-[#C5A059]">
                    Learn it. Apply it. Build with it.
                  </p>

                  <p className="mt-5 text-base text-[#D2D8E2] leading-relaxed max-w-xl">
                    A concise, practical curriculum designed to move professionals from foundational neural concepts
                    and structured prompting to full-stack AI applications, Model Context Protocol integrations,
                    and enterprise-ready agentic workflows.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-6">
                  <a
                    href="#curriculum"
                    className="px-5 py-2.5 text-xs font-semibold bg-[#C5A059] text-[#0E1726] hover:bg-[#D4B16E] transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore 8-Week Curriculum
                  </a>
                  <a
                    href="#enquiries"
                    className="text-xs font-medium text-[#FAF8F3] underline underline-offset-4 decoration-white/30 hover:decoration-[#C5A059] transition-colors whitespace-nowrap shrink-0"
                  >
                    Request Cohort Schedule
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="border border-white/15 bg-[#152134] p-2 h-full flex flex-col">
                  <ResilientPlateImage
                    src={HERO_PLATE.src}
                    alt={HERO_PLATE.alt}
                    aspectClass="aspect-[16/9] lg:aspect-auto lg:flex-1"
                    className="min-h-[260px]"
                  />
                </div>
                <div className="mt-2.5 flex items-baseline gap-2 text-xs text-[#9AA6B8]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#C5A059] shrink-0">
                    {HERO_PLATE.plateNumber}
                  </span>
                  <span aria-hidden="true">—</span>
                  <span className="italic">{HERO_PLATE.caption}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Programme at a Glance Strip */}
          <div className="border-t border-white/15 bg-[#0A111D]">
            <div className="mx-auto max-w-[1200px] px-6">
              <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
                {PROGRAMME_METRICS.map((metric) => (
                  <div key={metric.label} className="py-5 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9AA6B8]">
                      {metric.label}
                    </dt>
                    <dd className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-white tabular-nums">
                      {metric.value}
                    </dd>
                    <dd className="mt-0.5 text-xs text-[#9AA6B8]">{metric.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Overview & Programme Methodology */}
        <section id="overview" className="scroll-mt-20 border-b border-[#DED7C8]">
          <div className="mx-auto max-w-[1200px] px-6 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7D5E24]">
                  Programme Overview
                </div>
                <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0E1726]">
                  Structured for Real Workplace Execution
                </h2>
                <p className="mt-4 text-[15px] text-[#4A5362] leading-relaxed">
                  Each week pairs a focused two-hour live teaching session with two to three hours of guided
                  hands-on lab work. Rather than passive theory, every module culminates in a tangible artifact—from
                  production prompt templates and executive KPI dashboards to deployed web apps and governed agentic
                  workflows.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    step: '01',
                    title: 'Live Conceptual Session',
                    timing: '2 Hours Weekly',
                    copy: 'Clear mental models, architectural trade-offs, and live instructor walkthroughs of each framework.',
                  },
                  {
                    step: '02',
                    title: 'Guided Lab Practice',
                    timing: '2–3 Hours Weekly',
                    copy: 'Apply concepts to realistic workplace datasets, codebases, and workflows with mastery self-checks.',
                  },
                  {
                    step: '03',
                    title: 'Business Capstone',
                    timing: 'Week 08 Synthesis',
                    copy: 'Unite at least three programme skills into an end-to-end solution demonstrating measurable ROI.',
                  },
                ].map((phase) => (
                  <div
                    key={phase.step}
                    className="border border-[#DED7C8] bg-white p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-baseline justify-between border-b border-[#EFEAE0] pb-3">
                        <span className="font-mono text-sm font-medium text-[#7D5E24] tabular-nums">
                          {phase.step}
                        </span>
                        <span className="font-mono text-[11px] text-[#6B7280] tabular-nums">
                          {phase.timing}
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-lg font-semibold text-[#0E1726]">
                        {phase.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4A5362] leading-relaxed">
                        {phase.copy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quick-Reference Curriculum Index & Controls */}
        <section id="curriculum" className="scroll-mt-20 border-b border-[#DED7C8] bg-[#F4F0E6]">
          <div className="mx-auto max-w-[1200px] px-6 py-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7D5E24]">
                  8-Week Curriculum Index
                </div>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0E1726]">
                  Complete Module Catalogue
                </h2>
              </div>

              {/* Interactive Filter & View Toolbar */}
              <div className="flex flex-wrap items-center gap-3 no-print">
                <div
                  role="group"
                  aria-label="Filter modules by month"
                  className="inline-flex items-center gap-1 p-1 bg-white border border-[#DED7C8]"
                >
                  {[
                    { value: 'all' as const, label: 'All 8 Weeks' },
                    { value: 1 as const, label: 'Month 1 · Foundations' },
                    { value: 2 as const, label: 'Month 2 · Engineering' },
                  ].map((tab) => (
                    <button
                      key={String(tab.value)}
                      type="button"
                      onClick={() => setMonthFilter(tab.value)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        monthFilter === tab.value
                          ? 'bg-[#0E1726] text-white'
                          : 'text-[#4A5362] hover:text-[#0E1726]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div
                  role="group"
                  aria-label="Catalogue reading mode"
                  className="inline-flex items-center gap-1 p-1 bg-white border border-[#DED7C8]"
                >
                  <button
                    type="button"
                    onClick={() => setCatalogueMode('full')}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      catalogueMode === 'full'
                        ? 'bg-[#7D5E24] text-white'
                        : 'text-[#4A5362] hover:text-[#0E1726]'
                    }`}
                  >
                    Full Catalogue
                  </button>
                  <button
                    type="button"
                    onClick={() => setCatalogueMode('focused')}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      catalogueMode === 'focused'
                        ? 'bg-[#7D5E24] text-white'
                        : 'text-[#4A5362] hover:text-[#0E1726]'
                    }`}
                  >
                    Single Spread
                  </button>
                </div>
              </div>
            </div>

            {/* Clickable 8-Week Index Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COURSE_MODULES.map((mod) => {
                const isSelected = catalogueMode === 'focused' && focusedWeek === mod.week;
                const isDimmed = monthFilter !== 'all' && mod.month !== monthFilter && catalogueMode === 'full';
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleSelectWeekFromIndex(mod.week, mod.id)}
                    className={`text-left p-5 border transition-colors flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#0E1726] text-[#FAF8F3] border-[#0E1726]'
                        : isDimmed
                        ? 'bg-white/60 border-[#E5DFD3] text-[#6B7280] opacity-65 hover:opacity-100'
                        : 'bg-white border-[#DED7C8] hover:border-[#0E1726] text-[#18202C]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider tabular-nums">
                        <span className={isSelected ? 'text-[#C5A059]' : 'text-[#7D5E24]'}>
                          {mod.weekLabel}
                        </span>
                        <span className={isSelected ? 'text-white/65' : 'text-[#6B7280]'}>
                          {mod.topicsLabel}
                        </span>
                      </div>
                      <div className="mt-2 font-serif text-base font-semibold leading-snug">
                        {mod.title}
                      </div>
                    </div>
                    <div
                      className={`mt-4 pt-3 border-t text-[11px] truncate ${
                        isSelected
                          ? 'border-white/15 text-white/80'
                          : 'border-[#EFEAE0] text-[#5B6472]'
                      }`}
                    >
                      {mod.deliverable}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Detailed Catalogue Spreads */}
        <section id="curriculum-reader" className="mx-auto max-w-[1200px] px-6 py-14">
          {catalogueMode === 'full' ? (
            <div className="space-y-8">
              {(monthFilter === 'all' || monthFilter === 1) && (
                <div>
                  <div className="mb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b-2 border-[#0E1726]">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7D5E24]">
                        Part I · Weeks 01–04
                      </span>
                      <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0E1726]">
                        Foundations, Prompting, Multimodal Creation &amp; Analytics
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-[#5B6472] tabular-nums">
                      4 Modules · 16 Learning Outcomes
                    </span>
                  </div>

                  <div>
                    {visibleModules
                      .filter((m) => m.month === 1)
                      .map((mod) => (
                        <ModuleSpread key={mod.id} module={mod} />
                      ))}
                  </div>
                </div>
              )}

              {(monthFilter === 'all' || monthFilter === 2) && (
                <div className={monthFilter === 'all' ? 'pt-6 print-break-before' : ''}>
                  <div className="mb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b-2 border-[#0E1726]">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7D5E24]">
                        Part II · Weeks 05–08
                      </span>
                      <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0E1726]">
                        Vibe Coding, Deployment, APIs, Agents &amp; Enterprise ROI
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-[#5B6472] tabular-nums">
                      4 Modules · 16 Learning Outcomes
                    </span>
                  </div>

                  <div>
                    {visibleModules
                      .filter((m) => m.month === 2)
                      .map((mod) => (
                        <ModuleSpread key={mod.id} module={mod} />
                      ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-[#DED7C8] bg-white px-5 py-3.5 no-print">
                <div className="font-mono text-xs text-[#4A5362] tabular-nums">
                  Inspecting <span className="font-semibold text-[#0E1726]">{activeFocusedModule.weekLabel}</span> of
                  08
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFocusedWeek((prev) => (prev > 1 ? prev - 1 : 8))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#DED7C8] text-[#0E1726] hover:bg-[#F2EFE7] transition-colors whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFocusedWeek((prev) => (prev < 8 ? prev + 1 : 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0E1726] text-white hover:bg-[#1B2A42] transition-colors whitespace-nowrap"
                  >
                    <span>Next Week</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <ModuleSpread module={activeFocusedModule} />
            </div>
          )}
        </section>

        {/* Enterprise Blueprints, Capstone & Responsible AI */}
        <section id="enterprise" className="scroll-mt-20 border-t border-b border-[#DED7C8] bg-[#0E1726] text-[#FAF8F3] print-break-before">
          <div className="mx-auto max-w-[1200px] px-6 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-white/15 pb-10">
              <div className="lg:col-span-7">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#C5A059]">
                  Enterprise Application &amp; Capstone
                </div>
                <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Five Business Segments. One End-to-End Capstone.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm text-[#D2D8E2] leading-relaxed">
                  Every participant translates programme skills into departmental business value—combining at least
                  three core capabilities into a live prototype backed by governance and ROI metrics.
                </p>
              </div>
            </div>

            {/* 5 Departmental Blueprints */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ENTERPRISE_DEPARTMENTS.map((dept) => (
                <div key={dept.department} className="border border-white/15 bg-white/[0.03] p-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#C5A059]">
                    {dept.focus}
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-white">
                    {dept.department}
                  </h3>
                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-3">
                    {dept.applications.map((item) => (
                      <li key={item} className="text-xs text-[#D2D8E2] leading-relaxed flex items-baseline gap-2">
                        <span className="font-mono text-[#C5A059]" aria-hidden="true">
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Capstone Brief + 5 Governance Pillars */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-10 border-t border-white/15">
              <div className="lg:col-span-5 border border-[#C5A059]/40 bg-[#152134] p-7">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5A059]">
                  Final Capstone Specification
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                  End-to-End Applied AI Solution
                </h3>
                <p className="mt-3 text-sm text-[#D2D8E2] leading-relaxed">
                  Select a real operational bottleneck in your organization or target industry and deliver a working
                  system uniting at least three skills from Weeks 1–7—for example, a RAG-grounded assistant, an
                  interactive KPI dashboard, and an automated HITL workflow.
                </p>
                <dl className="mt-6 space-y-2.5 border-t border-white/15 pt-4 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9AA6B8]">Minimum Integration</dt>
                    <dd className="font-mono text-white">3+ Programme Skills</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9AA6B8]">Defence Format</dt>
                    <dd className="font-mono text-white">Architecture + Live Demo + ROI</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5A059]">
                  Responsible AI in Business
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                  Five Pillars of Adoption Governance
                </h3>
                <div className="mt-5 divide-y divide-white/15 border-t border-b border-white/15">
                  {GOVERNANCE_PILLARS.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <div className="sm:col-span-1 font-mono text-xs text-[#C5A059] tabular-nums">
                        {pillar.index}
                      </div>
                      <div className="sm:col-span-4 text-sm font-semibold text-white">
                        {pillar.title}
                      </div>
                      <div className="sm:col-span-7 text-xs text-[#D2D8E2] leading-relaxed">
                        {pillar.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enquiries & Corporate Training */}
        <section id="enquiries" className="scroll-mt-20">
          <div className="mx-auto max-w-[1200px] px-6 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7D5E24]">
                  Admissions &amp; Corporate Training
                </div>
                <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0E1726]">
                  Ready to Apply AI with Confidence?
                </h2>
                <p className="mt-4 text-[15px] text-[#4A5362] leading-relaxed">
                  Request upcoming cohort schedules, syllabus briefings, or tailored corporate team training from
                  OnPath Learning Solutions.
                </p>

                <dl className="mt-8 border-t border-[#DED7C8] divide-y divide-[#DED7C8] text-sm">
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="text-[#5B6472]">Direct Support Line</dt>
                    <dd className="font-mono font-semibold text-[#0E1726] tabular-nums">050 128 8593</dd>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="text-[#5B6472]">Programme Format</dt>
                    <dd className="font-medium text-[#0E1726]">8 Weeks · Live + Guided Labs</dd>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="text-[#5B6472]">Provider</dt>
                    <dd className="font-medium text-[#0E1726]">OnPath Learning Solutions</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3 no-print">
                  <WhatsAppButton variant="inline" label="Message Us on WhatsApp" />
                  <button
                    type="button"
                    onClick={() => setShowAdminPanel((prev) => !prev)}
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold border border-[#DED7C8] text-[#0E1726] bg-white hover:bg-[#F2EFE7] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Database className="w-3.5 h-3.5 text-[#7D5E24]" aria-hidden="true" />
                    <span>{showAdminPanel ? 'Hide Backend Enquiries' : 'Backend Enquiries Access'}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 no-print">
                <EnquiryForm />
              </div>
            </div>

            {showAdminPanel && <AdminEnquiriesPanel />}
          </div>
        </section>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-[#DED7C8] bg-[#F4F0E6]">
        <div className="mx-auto max-w-[1200px] px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5B6472]">
          <div>
            <span className="font-serif text-sm font-semibold text-[#0E1726]">
              OnPath Learning Solutions
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Applied Artificial Intelligence Catalogue</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#overview" className="hover:text-[#0E1726] transition-colors">
              Overview
            </a>
            <a href="#curriculum" className="hover:text-[#0E1726] transition-colors">
              8-Week Curriculum
            </a>
            <a href="#enterprise" className="hover:text-[#0E1726] transition-colors">
              Enterprise &amp; Capstone
            </a>
            <span className="font-mono tabular-nums text-[#0E1726]">050 128 8593</span>
          </div>
        </div>
      </footer>

      <WhatsAppButton variant="floating" label="WhatsApp" />
    </div>
  );
}
