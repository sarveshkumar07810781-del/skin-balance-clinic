import {ArrowDownRight, MessageCircle, ShieldCheck} from 'lucide-react';
import {useState} from 'react';

const HERO_IMAGE = '/src/assets/images/hero_luxury_clinic_1797506203371.jpg';

interface HeroProps {
  onBookClick: () => void;
}

const CLINIC_CREDENTIALS = [
  {label: 'Clinical Discipline', value: 'Board-Guided Dermatology'},
  {label: 'Restoration Focus', value: 'Autologous PRP & Follicular Care'},
  {label: 'Skin Protocols', value: 'Medical-Grade Resurfacing'},
  {label: 'Consultation Style', value: 'Private 1-on-1 Diagnostic Suites'},
];

export function Hero({onBookClick}: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-[#0B0B0C] text-[#F6F1E7] border-b border-[#C9A45C]/15">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-[0.06em] text-[#C9A45C] mb-5">
                Skin Balance · Clinical Aesthetics &amp; Hair Restoration
              </p>

              <h1 className="font-display text-[2.35rem] sm:text-[3.1rem] lg:text-[3.65rem] font-semibold leading-[1.08] tracking-[-0.01em] text-[#F6F1E7] [text-wrap:balance]">
                Personalized Solutions for Healthy Skin &amp; Hair
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#F6F1E7]/78 max-w-xl">
                Advanced Aesthetic Care, Hair Restoration &amp; Clinical Treatments
              </p>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#F6F1E7]/62 max-w-lg">
                Evidence-led trichology, regenerative PRP protocols, and customized dermatological care designed around your biology, skin barrier, and long-term vitality.
              </p>

              {/* Primary WhatsApp CTA + Secondary Treatment Explorer */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/919319702100"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#1E8E49] hover:bg-[#19783D] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Chat on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#DFC07C] border border-[#C9A45C]/45 hover:border-[#C9A45C] hover:bg-[#C9A45C]/10 rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
                >
                  Request Consultation
                  <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#F6F1E7]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F6F1E7]/65">
              <span>Mon – Sat: 10:00 AM – 7:30 PM</span>
              <span aria-hidden="true" className="text-[#C9A45C]">·</span>
              <span>Direct Clinic Desk: +91 93197 02100</span>
            </div>
          </div>

          {/* Right Architectural Visual Frame */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[380px] lg:h-full rounded-sm overflow-hidden border border-[#C9A45C]/25 bg-[#141416]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="SKIN BALANCE luxury dermatology and aesthetic clinic reception suite in matte black stone and warm travertine"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#181715] to-[#0B0B0C]">
                  <ShieldCheck className="w-10 h-10 text-[#C9A45C] mb-3" />
                  <p className="font-display text-2xl text-[#F6F1E7]">SKIN BALANCE Suite</p>
                  <p className="text-sm text-[#F6F1E7]/65 mt-1">Private Aesthetic &amp; Hair Restoration Sanctuary</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/85 via-[#0B0B0C]/20 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.06em] text-[#DFC07C]">
                    Young Forever Philosophy
                  </p>
                  <p className="font-display text-xl sm:text-2xl text-[#F6F1E7] mt-0.5">
                    Precision Diagnostics &amp; Restorative Aesthetics
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Clinical Strip Below Hero Split */}
        <div className="mt-10 lg:mt-14 pt-8 border-t border-[#C9A45C]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {CLINIC_CREDENTIALS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium tracking-[0.04em] text-[#C9A45C]">{item.label}</p>
              <p className="text-sm sm:text-[15px] font-medium text-[#F6F1E7]/90">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
