import {Clock, MessageCircle, Phone} from 'lucide-react';
import {LotusLogo} from './LotusLogo';

export function Footer() {
  return (
    <footer id="contact-footer" className="bg-[#080809] text-[#F6F1E7] border-t border-[#C9A45C]/20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F6F1E7]/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <LotusLogo />
            <p className="text-sm leading-relaxed text-[#F6F1E7]/65 max-w-sm">
              Luxury dermatology, trichology, and regenerative aesthetic care tailored to preserve balanced skin and enduring hair vitality.
            </p>
          </div>

          {/* Clinic Hours Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#C9A45C]">
              Clinic Hours
            </p>
            <div className="space-y-2 text-sm text-[#F6F1E7]/80">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium">Monday – Saturday</p>
                  <p className="text-[#F6F1E7]/65 tabular-nums">10:00 AM – 7:30 PM</p>
                </div>
              </div>
              <div className="pl-6.5">
                <p className="font-medium">Sunday</p>
                <p className="text-[#F6F1E7]/65">By Prior Appointment</p>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp & Call Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#C9A45C]">
              Appointments &amp; Inquiries
            </p>
            <div className="space-y-3">
              <a
                href="https://wa.me/919319702100"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm font-medium text-[#F6F1E7] hover:text-[#DFC07C] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp: +91 93197 02100</span>
              </a>

              <a
                href="tel:+919319702100"
                className="flex items-center gap-2.5 text-sm font-medium text-[#F6F1E7] hover:text-[#DFC07C] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call: +91 93197 02100</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6F1E7]/50">
          <p>© {new Date().getFullYear()} SKIN BALANCE — YOUNG FOREVER. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#treatments" className="hover:text-[#C9A45C] transition-colors">
              Treatments
            </a>
            <a href="#transformations" className="hover:text-[#C9A45C] transition-colors">
              Transformations
            </a>
            <a href="#appointment" className="hover:text-[#C9A45C] transition-colors">
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
