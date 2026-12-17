import {Award, CheckCircle2, Microscope, Shield, SlidersHorizontal, Sparkles} from 'lucide-react';
import {useState} from 'react';

interface TransformationCase {
  id: string;
  title: string;
  category: string;
  timeframe: string;
  sessions: string;
  outcome: string;
  summary: string;
  image: string;
  imageAlt: string;
  beforeFilter: string;
}

const CASES: TransformationCase[] = [
  {
    id: 'skin-clarity',
    title: 'Pigmentation & Barrier Radiance Protocol',
    category: 'Advanced Skin Care & Clinical Resurfacing',
    timeframe: '12 Weeks',
    sessions: '4 Medi-Facial + Peel Sessions',
    outcome: 'Visible tone uniformity & refined pore texture',
    summary:
      'Targeted melasma suppression and barrier lipid replenishment tailored to sensitive skin phototypes without harsh downtime.',
    image: '/src/assets/images/transformation_skin_radiance_1797506203549.jpg',
    imageAlt: 'Clinical skincare clarity and radiant balanced complexion study',
    beforeFilter: 'brightness(0.78) contrast(1.18) saturate(0.72) sepia(0.14)',
  },
  {
    id: 'hair-density',
    title: 'PRP Follicular Density & Scalp Restoration',
    category: 'Hair Loss & PRP Therapy',
    timeframe: '24 Weeks',
    sessions: '6 Autologous PRP + Peptide Sessions',
    outcome: 'Stronger shaft caliber & fuller crown coverage',
    summary:
      'Double-spin autologous PRP paired with peptide scalp micro-infusion to revitalize miniaturized follicles and reduce daily shedding.',
    image: '/src/assets/images/transformation_hair_density_1797506204908.jpg',
    imageAlt: 'Clinical hair restoration density and luster study',
    beforeFilter: 'brightness(0.74) contrast(1.14) saturate(0.68) blur(0.6px)',
  },
];

const WHY_CHOOSE_PILLARS = [
  {
    icon: Microscope,
    title: 'Diagnostic-First Protocols',
    description:
      'Every treatment begins with digital scalp and skin analysis rather than one-size-fits-all spa packages.',
  },
  {
    icon: Shield,
    title: 'Medical-Grade Purity & Safety',
    description:
      'Sterile single-use consumables, calibrated dermatological devices, and US-FDA-cleared clinical actives.',
  },
  {
    icon: Sparkles,
    title: 'Natural, Balanced Aesthetics',
    description:
      'Subtle restorative enhancements that preserve your facial harmony and natural hair texture—never overdone.',
  },
  {
    icon: Award,
    title: 'Dedicated Clinical Continuity',
    description:
      'Consistent follow-up mapping across every session with direct WhatsApp access to our care coordination desk.',
  },
];

export function TransformationsSection() {
  const [activeCaseId, setActiveCaseId] = useState<string>(CASES[0].id);
  const [sliderPosition, setSliderPosition] = useState<number>(52);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const activeCase = CASES.find((item) => item.id === activeCaseId) ?? CASES[0];

  return (
    <section id="transformations" className="bg-[#0B0B0C] text-[#F6F1E7] py-16 sm:py-20 lg:py-24 border-b border-[#C9A45C]/15">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Part 1: Before & After Transformations */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#F6F1E7]/10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.06em] text-[#C9A45C] mb-3">
              Clinical Evidence
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] text-[#F6F1E7] [text-wrap:balance]">
              Before &amp; After Transformations
            </h2>
          </div>

          {/* Case Switcher */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#141416] border border-[#C9A45C]/25 rounded-sm self-start lg:self-auto">
            {CASES.map((item) => {
              const isActive = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveCaseId(item.id);
                    setSliderPosition(52);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#C9A45C] text-[#0B0B0C] font-semibold'
                      : 'text-[#F6F1E7]/75 hover:text-[#F6F1E7]'
                  }`}
                >
                  {item.id === 'skin-clarity' ? 'Skin Radiance' : 'Hair Restoration'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Comparison Showcase */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden border border-[#C9A45C]/30 bg-[#141416] select-none">
              {!imgFailed[activeCase.id] ? (
                <>
                  {/* AFTER (Full Radiance Base Layer) */}
                  <img
                    src={activeCase.image}
                    alt={`${activeCase.imageAlt} — Post-treatment result`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed((prev) => ({...prev, [activeCase.id]: true}))}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* BEFORE (Clipped Baseline Layer) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`}}
                  >
                    <img
                      src={activeCase.image}
                      alt={`${activeCase.imageAlt} — Baseline condition`}
                      referrerPolicy="no-referrer"
                      style={{filter: activeCase.beforeFilter}}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>

                  {/* Comparison Divider Line */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 w-[2px] bg-[#DFC07C] pointer-events-none"
                    style={{left: `${sliderPosition}%`}}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#0B0B0C] border border-[#DFC07C] flex items-center justify-center shadow-md">
                      <SlidersHorizontal className="w-4 h-4 text-[#DFC07C]" />
                    </div>
                  </div>

                  {/* Top Corner Labels */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#0B0B0C]/85 border border-[#F6F1E7]/20 text-xs font-medium tracking-wide text-[#F6F1E7]/90 rounded-sm pointer-events-none">
                    Baseline
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-[#0B0B0C]/85 border border-[#C9A45C]/50 text-xs font-medium tracking-wide text-[#DFC07C] rounded-sm pointer-events-none">
                    After {activeCase.timeframe}
                  </div>

                  {/* Accessible Interactive Range Overlay */}
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    aria-label={`Compare baseline and post-treatment view for ${activeCase.title}`}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                  />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Sparkles className="w-8 h-8 text-[#C9A45C] mb-3" />
                  <p className="font-display text-2xl text-[#F6F1E7]">{activeCase.title}</p>
                  <p className="text-sm text-[#F6F1E7]/65 mt-2">{activeCase.outcome}</p>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#F6F1E7]/60">
              <span>Drag across the frame to compare baseline vs. clinical progression</span>
              <span className="tabular-nums text-[#C9A45C]">{sliderPosition}% split</span>
            </div>
          </div>

          {/* Case Clinical Metrics & Summary */}
          <div className="lg:col-span-5 bg-[#141416] border border-[#C9A45C]/20 rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#C9A45C]">
                {activeCase.category}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F6F1E7] mt-2 leading-snug">
                {activeCase.title}
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#F6F1E7]/75">
                {activeCase.summary}
              </p>

              <dl className="mt-7 space-y-4 border-t border-[#F6F1E7]/10 pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-medium text-[#F6F1E7]/55">Duration</dt>
                  <dd className="text-sm font-semibold text-[#DFC07C] tabular-nums">{activeCase.timeframe}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-medium text-[#F6F1E7]/55">Protocol</dt>
                  <dd className="text-sm font-medium text-[#F6F1E7] text-right">{activeCase.sessions}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-xs font-medium text-[#F6F1E7]/55">Clinical Outcome</dt>
                  <dd className="text-sm font-medium text-[#F6F1E7]/90 text-right max-w-[60%]">
                    {activeCase.outcome}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-5 border-t border-[#F6F1E7]/10 flex items-center gap-2.5 text-xs text-[#F6F1E7]/65">
              <CheckCircle2 className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
              <span>Individual results vary based on clinical assessment and adherence.</span>
            </div>
          </div>
        </div>

        {/* Part 2: Why Choose Skin Balance */}
        <div id="why-choose-us" className="mt-20 pt-16 border-t border-[#C9A45C]/20">
          <div className="max-w-2xl mb-10">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.06em] text-[#C9A45C] mb-3">
              The Clinic Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F6F1E7] [text-wrap:balance]">
              Why Choose Skin Balance
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 bg-[#141416] border border-[#F6F1E7]/10 hover:border-[#C9A45C]/45 rounded-sm transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-sm bg-[#0B0B0C] border border-[#C9A45C]/35 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#C9A45C]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#F6F1E7]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F6F1E7]/70">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
