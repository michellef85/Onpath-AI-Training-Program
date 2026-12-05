import React from 'react';
import { CourseModule } from '../data/curriculum';
import { ArchitecturalPlate } from './ArchitecturalPlates';
import { ResilientPlateImage } from './ResilientPlateImage';

interface ModuleSpreadProps {
  module: CourseModule;
}

export const ModuleSpread: React.FC<ModuleSpreadProps> = ({ module }) => {
  return (
    <article
      id={module.id}
      className="scroll-mt-24 border-t border-[#DED7C8] pt-10 pb-14 print-break-inside-avoid"
    >
      {/* Editorial Header */}
      <div className="mb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#7D5E24] tabular-nums">
            <span>{module.weekLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{module.topicsLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#5B6472]">{module.monthTitle}</span>
          </div>
          <h3 className="mt-2.5 font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1726]">
            {module.title}
          </h3>
          <p className="mt-2 text-base text-[#4A5362] max-w-2xl leading-relaxed">
            {module.deck}
          </p>
        </div>

        <div className="lg:col-span-4 lg:text-right border-t lg:border-t-0 border-[#E8E2D5] pt-4 lg:pt-0">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B7280]">
            Module Deliverable
          </div>
          <div className="mt-1 text-sm font-semibold text-[#0E1726]">
            {module.deliverable}
          </div>
        </div>
      </div>

      {/* Asymmetric Catalogue Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Visual Plate + Frameworks + Lab */}
        <div className="lg:col-span-5 space-y-6">
          <figure>
            <div className="border border-[#DED7C8] bg-white p-2">
              {module.plate.kind === 'image' ? (
                <ResilientPlateImage src={module.plate.src} alt={module.plate.alt} />
              ) : (
                <ArchitecturalPlate variant={module.plate.variant} />
              )}
            </div>
            <figcaption className="mt-2.5 flex items-baseline gap-2 text-xs text-[#5B6472] leading-relaxed">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#7D5E24] shrink-0">
                {module.plate.plateNumber}
              </span>
              <span aria-hidden="true">—</span>
              <span className="italic">{module.plate.caption}</span>
            </figcaption>
          </figure>

          <div className="border border-[#E5DFD3] bg-[#F5F2EA] p-5">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D5E24]">
              Core Frameworks &amp; Techniques
            </h4>
            <ul className="mt-3 space-y-2">
              {module.coreFrameworks.map((framework) => (
                <li
                  key={framework}
                  className="text-sm text-[#18202C] flex items-baseline gap-2.5 leading-snug"
                >
                  <span className="font-mono text-[11px] text-[#9A7634]" aria-hidden="true">
                    /
                  </span>
                  <span>{framework}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Executive Overview + Key Learning Outcomes + Practical Lab */}
        <div className="lg:col-span-7 space-y-8">
          <p className="text-[15px] leading-relaxed text-[#2D3644] max-w-prose">
            {module.summary}
          </p>

          <div>
            <div className="flex items-baseline justify-between border-b border-[#0E1726]/15 pb-2.5">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#0E1726] font-medium">
                Key Learning Outcomes
              </h4>
              <span className="font-mono text-[11px] text-[#6B7280] tabular-nums">
                4 Outcomes
              </span>
            </div>

            <div className="divide-y divide-[#E5DFD3]">
              {module.learningOutcomes.map((outcome) => (
                <div key={outcome.code} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <div className="sm:col-span-2 font-mono text-xs font-medium text-[#7D5E24] tabular-nums pt-0.5">
                    {outcome.code}
                  </div>
                  <div className="sm:col-span-10">
                    <div className="text-sm font-semibold text-[#0E1726]">
                      {outcome.headline}
                    </div>
                    <p className="mt-1 text-sm text-[#4A5362] leading-relaxed">
                      {outcome.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#DED7C8] bg-white p-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D5E24]">
              Guided Practical Lab
            </div>
            <p className="mt-1.5 text-sm text-[#18202C] leading-relaxed">
              {module.practicalLab}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};
