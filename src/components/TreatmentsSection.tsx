import {ArrowRight, Droplets, FlaskConical, Sparkles, Stethoscope} from 'lucide-react';
import {useState} from 'react';

export interface TreatmentItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  protocolNote: string;
  image?: string;
  imageAlt?: string;
  icon: 'hair' | 'prp' | 'skin' | 'clinical';
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'hair-loss-restoration',
    number: '01',
    title: 'Hair Loss & Restoration',
    subtitle: 'Follicular Diagnostics · Density Recovery',
    description:
      'Targeted scalp mapping, androgenetic thinning management, and restorative follicle stimulation designed to halt shedding and support natural regrowth.',
    protocolNote: 'Trichoscopy Assessment · Personalized Regimen',
    image: '/src/assets/images/treatment_hair_restoration_1797506203201.jpg',
    imageAlt: 'Clinical peptide hair restoration formulation on black stone and travertine',
    icon: 'hair',
  },
  {
    id: 'prp-hair-skin-therapy',
    number: '02',
    title: 'PRP Hair & Skin Therapy',
    subtitle: 'Autologous Growth Factors · Tissue Renewal',
    description:
      'High-concentration platelet-rich plasma protocols that awaken dormant hair follicles and stimulate collagen remodeling for firmer, luminous skin.',
    protocolNote: 'Double-Spin Protocol · Zero Synthetic Fillers',
    icon: 'prp',
  },
  {
    id: 'advanced-skin-care-facials',
    number: '03',
    title: 'Advanced Skin Care & Facials',
    subtitle: 'Medi-Facials · Barrier & Pigment Refinement',
    description:
      'Clinical hydro-infusion facials, controlled chemical resurfacing, and cellular hydration therapies formulated to restore clarity, tone, and radiance.',
    protocolNote: 'Medical-Grade Actives · Tailored to Skin Phototype',
    image: '/src/assets/images/treatment_skin_facial_1797506206309.jpg',
    imageAlt: 'Luxury aesthetic dermatology treatment room with gold facial tools',
    icon: 'skin',
  },
  {
    id: 'personalized-clinical-solutions',
    number: '04',
    title: 'Personalized Clinical Solutions',
    subtitle: 'Bespoke Dermatology · Preventive Longevity',
    description:
      'Comprehensive treatment plans addressing acne scarring, melasma, fine lines, and scalp sensitivity under dedicated clinical supervision.',
    protocolNote: '1-on-1 Consultation · Longitudinal Progress Tracking',
    icon: 'clinical',
  },
];

interface TreatmentsSectionProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

function TreatmentIcon({type}: {type: TreatmentItem['icon']}) {
  const iconClass = 'w-5 h-5 text-[#9F7C38]';
  switch (type) {
    case 'hair':
      return <FlaskConical className={iconClass} aria-hidden="true" />;
    case 'prp':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'skin':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'clinical':
      return <Stethoscope className={iconClass} aria-hidden="true" />;
  }
}

export function TreatmentsSection({onSelectTreatment}: TreatmentsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="treatments" className="bg-[#F6F1E7] text-[#181715] py-16 sm:py-20 lg:py-24 border-b border-[#181715]/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#181715]/12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.06em] text-[#9F7C38] mb-3">
              Clinical Care Menu
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] text-[#181715] [text-wrap:balance]">
              Our Specialized Treatments
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#181715]/72 max-w-md">
            Every protocol begins with a clinical evaluation of skin barrier health and follicular density so treatments deliver lasting, natural balance.
          </p>
        </div>

        {/* 4-Card Specialized Treatment Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TREATMENTS.map((treatment) => {
            const hasImage = Boolean(treatment.image) && !failedImages[treatment.id];

            return (
              <article
                key={treatment.id}
                className="group bg-[#FAF7F2] border border-[#181715]/12 hover:border-[#C9A45C] rounded-sm overflow-hidden transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  {hasImage && (
                    <div className="relative h-52 sm:h-56 overflow-hidden bg-[#181715] border-b border-[#181715]/10">
                      <img
                        src={treatment.image}
                        alt={treatment.imageAlt || treatment.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [treatment.id]: true}))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-11 h-11 rounded-sm bg-[#F6F1E7] border border-[#C9A45C]/40 flex items-center justify-center shrink-0">
                        <TreatmentIcon type={treatment.icon} />
                      </div>
                      <span className="font-display text-xl font-semibold text-[#9F7C38] tabular-nums">
                        {treatment.number}
                      </span>
                    </div>

                    <p className="text-xs font-medium tracking-[0.06em] text-[#181715]/60 mb-2">
                      {treatment.subtitle}
                    </p>

                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold leading-snug text-[#181715]">
                      {treatment.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#181715]/75">
                      {treatment.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-[#181715]/8 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-[#181715]/58">
                    {treatment.protocolNote}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectTreatment(treatment.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#9F7C38] hover:text-[#181715] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9F7C38]"
                  >
                    Book Consultation
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
