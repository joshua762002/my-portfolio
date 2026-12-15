import { CheckCircle2, Sparkles, ArrowUpRight, ShieldCheck } from 'lucide-react';

export default function ProjectPreview({ type, compact = false }) {
  if (type === 'fintech') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-[#0D0D11] border border-white/[0.07] ${
          compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
        }`}
      >
        {/* Top subtle grid */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E2C799]" />
            <span className="text-[11px] font-mono text-[#9898A3]">
              VESPER · TREASURY OS
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-400/20">
            FX Hedged
          </span>
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-7 rounded-lg bg-[#141419] border border-white/[0.06] p-3.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#9898A3]">
              Consolidated Liquidity
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-semibold tabular-nums text-[#F4F4F5]">
                $4,820,400
              </span>
              <span className="text-[11px] font-mono text-emerald-400">+12.4%</span>
            </div>
            {/* Cashflow sparkline */}
            <svg
              viewBox="0 0 220 56"
              className="w-full h-12 mt-3 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="vesperFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E2C799" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#E2C799" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 44 C 35 42, 45 26, 80 30 C 110 34, 130 14, 165 18 C 190 21, 205 9, 220 6 L 220 56 L 0 56 Z"
                fill="url(#vesperFill)"
              />
              <path
                d="M0 44 C 35 42, 45 26, 80 30 C 110 34, 130 14, 165 18 C 190 21, 205 9, 220 6"
                fill="none"
                stroke="#E2C799"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="220" cy="6" r="3.5" fill="#E2C799" />
            </svg>
          </div>

          <div className="col-span-5 rounded-lg bg-[#17171D] border border-[#E2C799]/25 p-3.5 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono text-[#E2C799]">
                APPROVAL DRAWER
              </div>
              <div className="mt-1.5 text-xs font-medium text-[#F4F4F5]">
                SG Entity Wire
              </div>
              <div className="text-[11px] font-mono text-[#9898A3] tabular-nums">
                $84,500.00
              </div>
            </div>
            <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
              <span className="text-[10px] text-[#9898A3]">Runway: 22m</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded bg-[#E2C799] text-[#09090B]">
                Sign <ArrowUpRight className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'system') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-[#0D0D11] border border-white/[0.07] ${
          compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-mono text-[#9898A3]">
            KINETIX · TOKEN PIPELINE v3.4
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#9EC5AB] bg-[#9EC5AB]/10 border border-[#9EC5AB]/20 px-2 py-0.5 rounded-full">
            <ShieldCheck className="w-3 h-3" /> WCAG AA
          </span>
        </div>

        <div className="grid grid-cols-12 gap-3">
          {/* Token Swatches */}
          <div className="col-span-6 rounded-lg bg-[#141419] border border-white/[0.06] p-3 space-y-2">
            <div className="text-[10px] font-mono text-[#9898A3]">SEMANTIC TOKENS</div>
            {[
              { name: 'surface.primary', hex: '#09090B', swatch: 'bg-[#09090B] border border-white/20' },
              { name: 'accent.brand', hex: '#9EC5AB', swatch: 'bg-[#9EC5AB]' },
              { name: 'ink.muted', hex: '#9898A3', swatch: 'bg-[#9898A3]' },
            ].map((tok) => (
              <div key={tok.name} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-sm ${tok.swatch}`} />
                  <span className="font-mono text-[#D4D4DA] truncate">{tok.name}</span>
                </div>
                <span className="font-mono text-[10px] text-[#7B7B85] hidden sm:inline">
                  {tok.hex}
                </span>
              </div>
            ))}
          </div>

          {/* Component States */}
          <div className="col-span-6 rounded-lg bg-[#141419] border border-white/[0.06] p-3 flex flex-col justify-between">
            <div className="text-[10px] font-mono text-[#9898A3]">COMPONENT SPEC</div>
            <div className="my-2 flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-md bg-[#9EC5AB] text-[#09090B] text-[10px] font-semibold">
                Primary
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-[#9EC5AB]/50 text-[#F4F4F5] text-[10px] font-medium ring-2 ring-[#9EC5AB]/20">
                Focus
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#9898A3] flex items-center justify-between">
              <span>68 components</span>
              <span className="text-[#9EC5AB]">14 squads</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'mobile') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-[#0D0D11] border border-white/[0.07] ${
          compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-mono text-[#9898A3]">
            SORA · CARE COMPANION
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#A9B8E8]/10 text-[#A9B8E8] border border-[#A9B8E8]/20">
            iOS &amp; Android
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Phone Screen 1 */}
          <div className="rounded-xl bg-[#14141A] border border-white/[0.07] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-[10px] text-[#9898A3]">
              <span>Morning Check-in</span>
              <span className="font-mono text-[#A9B8E8]">08:15</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-[#A9B8E8] border-t-white/20 flex items-center justify-center text-[11px] font-semibold text-[#F4F4F5]">
                82%
              </div>
              <div>
                <div className="text-xs font-medium text-[#F4F4F5]">Steady Rhythm</div>
                <div className="text-[10px] text-[#9898A3]">5-day gentle streak</div>
              </div>
            </div>
          </div>

          {/* Phone Screen 2 */}
          <div className="rounded-xl bg-[#14141A] border border-white/[0.07] p-3.5 flex flex-col justify-between">
            <div className="text-[10px] text-[#9898A3]">Symptom Log</div>
            <div className="flex gap-1.5 my-2">
              {['Calm', 'Rested', 'Low'].map((chip, idx) => (
                <span
                  key={chip}
                  className={`px-2 py-0.5 rounded-full text-[10px] ${
                    idx === 0
                      ? 'bg-[#A9B8E8]/20 text-[#A9B8E8] border border-[#A9B8E8]/35'
                      : 'bg-white/[0.04] text-[#9898A3]'
                  }`}
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-300">
              <CheckCircle2 className="w-3 h-3" />
              <span>Shared with Dr. Sato</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 'canvas' (Looma AI Canvas)
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-[#0D0D11] border border-white/[0.07] ${
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] font-mono text-[#9898A3]">
          LOOMA · SPATIAL SYNTHESIS
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#E2C799] bg-[#E2C799]/10 border border-[#E2C799]/20 px-2 py-0.5 rounded-full">
          <Sparkles className="w-2.5 h-2.5" /> Grounded AI
        </span>
      </div>

      <div className="relative rounded-lg bg-[#131318] border border-white/[0.06] p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="px-2.5 py-1.5 rounded-md bg-[#1B1B22] border border-[#E2C799]/30 text-[11px] text-[#F4F4F5]">
            Theme: Onboarding Friction
          </div>
          <span className="text-[10px] font-mono text-[#9898A3]">14 citations</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 rounded-md bg-[#0E0E12] border border-white/[0.05] text-[10px] text-[#A8A8B3]">
            &ldquo;I didn&apos;t know which workspace to pick first.&rdquo;
            <div className="mt-1 font-mono text-[9px] text-[#E2C799]">[P04 · 04:12]</div>
          </div>
          <div className="p-2.5 rounded-md bg-[#0E0E12] border border-white/[0.05] text-[10px] text-[#A8A8B3]">
            &ldquo;Template preview saved me 20 minutes.&rdquo;
            <div className="mt-1 font-mono text-[9px] text-[#E2C799]">[P09 · 11:38]</div>
          </div>
        </div>
      </div>
    </div>
  );
}
