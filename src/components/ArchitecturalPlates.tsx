import React from 'react';

interface ArchitecturalPlateProps {
  variant: 'rctfc' | 'fullstack' | 'enterprise';
}

export const ArchitecturalPlate: React.FC<ArchitecturalPlateProps> = ({ variant }) => {
  if (variant === 'rctfc') {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1726] p-6 sm:p-8 text-[#FAF8F3] flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/15 pb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
            Context Engineering Architecture
          </span>
          <span className="font-mono text-[11px] tabular-nums text-white/60">128K – 1M+ TOKENS</span>
        </div>

        <div className="my-auto grid grid-cols-1 gap-2.5 py-3">
          {[
            { code: 'R', label: 'Role', note: 'Domain persona & rigor standard' },
            { code: 'C', label: 'Context', note: 'Grounded RAG docs & audience' },
            { code: 'T', label: 'Task', note: 'Unambiguous action directive' },
            { code: 'F', label: 'Format', note: 'JSON schema, table, or brief' },
            { code: 'C', label: 'Constraints', note: 'Few-shot examples & guardrails' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between border border-white/12 bg-white/[0.03] px-3.5 py-2"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium text-[#C5A059] w-4">{item.code}</span>
                <span className="text-xs font-semibold tracking-wide text-white">{item.label}</span>
              </div>
              <span className="text-[11px] text-white/65 truncate max-w-[58%]">{item.note}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-mono text-white/60">
          <span>ZERO-SHOT / FEW-SHOT</span>
          <span>CHAIN-OF-THOUGHT</span>
          <span>VERIFIED RAG</span>
        </div>
      </div>
    );
  }

  if (variant === 'fullstack') {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EFE7] p-6 sm:p-8 text-[#18202C] border border-[#DFD8C8] flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#D5CCBA] pb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7D5E24]">
            Vibe Coding & Cloud Pipeline
          </span>
          <span className="font-mono text-[11px] text-[#5B6472]">PRD → PRODUCTION</span>
        </div>

        <div className="my-auto space-y-3 py-2">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="border border-[#D5CCBA] bg-white p-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#7D5E24]">Layer 01</div>
              <div className="mt-1 text-xs font-semibold text-[#0E1726]">Frontend UI</div>
              <div className="mt-0.5 text-[11px] text-[#5B6472]">React & Tailwind</div>
            </div>
            <div className="border border-[#D5CCBA] bg-white p-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#7D5E24]">Layer 02</div>
              <div className="mt-1 text-xs font-semibold text-[#0E1726]">Backend API</div>
              <div className="mt-0.5 text-[11px] text-[#5B6472]">Logic & Model Calls</div>
            </div>
            <div className="border border-[#D5CCBA] bg-white p-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#7D5E24]">Layer 03</div>
              <div className="mt-1 text-xs font-semibold text-[#0E1726]">Database</div>
              <div className="mt-0.5 text-[11px] text-[#5B6472]">Persistent State</div>
            </div>
          </div>

          <svg
            viewBox="0 0 420 56"
            className="w-full h-12"
            role="img"
            aria-label="Deployment workflow from PRD through Git, environment variables, to cloud HTTPS"
          >
            <line x1="20" y1="28" x2="400" y2="28" stroke="#B69249" strokeWidth="1.25" strokeDasharray="3 3" />
            {[
              { x: 40, label: '01 PRD' },
              { x: 145, label: '02 SLICES' },
              { x: 255, label: '03 GIT + .ENV' },
              { x: 365, label: '04 HTTPS' },
            ].map((node) => (
              <g key={node.label}>
                <rect x={node.x - 36} y="14" width="72" height="28" fill="#0E1726" />
                <text
                  x={node.x}
                  y="32"
                  textAnchor="middle"
                  fill="#FAF8F3"
                  fontSize="9"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-[#D5CCBA] pt-3 text-[11px] font-mono text-[#5B6472]">
          <span>INCREMENTAL BUILDS</span>
          <span>SECRET ISOLATION</span>
          <span>LIVE CI/CD</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1726] p-6 sm:p-8 text-[#FAF8F3] flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/15 pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
          Enterprise Value Architecture
        </span>
        <span className="font-mono text-[11px] text-white/60">5 DEPARTMENTS · 5 PILLARS</span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-2.5 py-2">
        {[
          { dept: 'Admin & HR', metric: 'RAG Policy & Hiring' },
          { dept: 'Operations', metric: 'SOPs & Contracts' },
          { dept: 'Sales & Marketing', metric: 'Outbound & CRM' },
          { dept: 'Finance', metric: 'P&L & Reconciliation' },
        ].map((item) => (
          <div key={item.dept} className="border border-white/12 bg-white/[0.03] p-3">
            <div className="text-xs font-semibold text-white">{item.dept}</div>
            <div className="mt-0.5 text-[11px] text-[#C5A059]">{item.metric}</div>
          </div>
        ))}
        <div className="col-span-2 border border-[#C5A059]/40 bg-[#C5A059]/10 p-3 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-white">Customer Service & Capstone</div>
            <div className="mt-0.5 text-[11px] text-white/75">
              Grounded resolution + 3-skill end-to-end live prototype
            </div>
          </div>
          <span className="font-mono text-[11px] text-[#C5A059] shrink-0">ROI GATE</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-mono text-white/60">
        <span>ROI BASELINE</span>
        <span>PRIVACY</span>
        <span>OVERSIGHT</span>
      </div>
    </div>
  );
};
