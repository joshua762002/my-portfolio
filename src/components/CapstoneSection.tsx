import { Building2, Cpu, MapPin, QrCode, Route, ShieldAlert } from 'lucide-react';
import { CAPSTONE_PROJECT } from '../data/portfolio';
import Reveal from './Reveal';
import SpotlightCard from './SpotlightCard';

const FEATURE_ICONS = {
  qr: QrCode,
  ai: Cpu,
  gps: MapPin,
  fare: ShieldAlert,
};

export default function CapstoneSection() {
  return (
    <section
      id="capstone"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
              04 · Capstone Project
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Capstone
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-8">
            {/* Top Overview + Metadata */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 dark:bg-red-500/15 border border-red-500/25 dark:border-red-400/30 text-xs font-mono text-red-700 dark:text-red-200">
                  <span>Intelligent Public Transportation System</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
                  {CAPSTONE_PROJECT.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-700 dark:text-slate-300 leading-relaxed">
                  {CAPSTONE_PROJECT.description}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-3 rounded-xl bg-zinc-100/80 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.08] p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                      Partner Cooperative
                    </div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white leading-snug mt-0.5">
                      {CAPSTONE_PROJECT.partner}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-200 dark:border-white/[0.06] flex items-start gap-3">
                  <Route className="w-4 h-4 text-rose-600 dark:text-rose-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                      Tested Route
                    </div>
                    <div className="text-sm font-medium text-zinc-800 dark:text-slate-200 mt-0.5">
                      {CAPSTONE_PROJECT.route}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Core System Capabilities */}
            <div className="pt-6 border-t border-zinc-200/80 dark:border-white/[0.07] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CAPSTONE_PROJECT.features.map((feature) => {
                const Icon = FEATURE_ICONS[feature.id];
                return (
                  <SpotlightCard
                    key={feature.id}
                    className="rounded-xl p-4"
                  >
                    <div className="space-y-2.5">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-500/15 to-rose-500/15 border border-red-400/25 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-red-600 dark:text-red-300" aria-hidden="true" />
                      </div>
                      <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                        {feature.detail}
                      </p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
