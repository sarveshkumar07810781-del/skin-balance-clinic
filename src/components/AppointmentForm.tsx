import {Calendar, CheckCircle2, MessageCircle, Phone, User} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {TREATMENTS} from './TreatmentsSection';

const CLINIC_WHATSAPP_NUMBER = '919319702100';

interface AppointmentFormProps {
  selectedTreatment: string;
}

export function AppointmentForm({selectedTreatment}: AppointmentFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(selectedTreatment || TREATMENTS[0].title);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedTreatment) {
      setTreatment(selectedTreatment);
      setSubmittedUrl(null);
    }
  }, [selectedTreatment]);

  const buildWhatsAppUrl = () => {
    const lines = [
      'Hello SKIN BALANCE — YOUNG FOREVER,',
      'I would like to book an aesthetic / clinical consultation:',
      '',
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Treatment: ${treatment}`,
      preferredDate ? `Preferred Date: ${preferredDate}` : 'Preferred Date: Next Available Slot',
      notes.trim() ? `Concern / Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    const encodedMessage = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodedMessage}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    const whatsappUrl = buildWhatsAppUrl();
    setSubmittedUrl(whatsappUrl);

    // Trigger anchor navigation cleanly without window.open / window.alert
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section id="appointment" className="bg-[#F6F1E7] text-[#181715] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Concierge Context */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-[0.06em] text-[#9F7C38] mb-3">
                Private Consultation
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] text-[#181715] [text-wrap:balance]">
                Reserve Your Clinic Visit
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#181715]/75">
                Share your details and preferred treatment below. Submitting prepares your appointment request directly on our clinic WhatsApp desk (+91 93197 02100) for instant slot confirmation.
              </p>
            </div>

            <div className="p-6 bg-[#FAF7F2] border border-[#181715]/12 rounded-sm space-y-4">
              <p className="text-xs font-semibold tracking-[0.05em] text-[#9F7C38]">
                Direct Concierge Desk
              </p>
              <div className="space-y-3 text-sm text-[#181715]/85">
                <a
                  href="https://wa.me/919319702100"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#9F7C38] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#1E8E49] shrink-0" aria-hidden="true" />
                  <span className="font-medium tabular-nums">WhatsApp: +91 93197 02100</span>
                </a>
                <a
                  href="tel:+919319702100"
                  className="flex items-center gap-3 hover:text-[#9F7C38] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#9F7C38] shrink-0" aria-hidden="true" />
                  <span className="font-medium tabular-nums">Call Clinic: +91 93197 02100</span>
                </a>
              </div>
              <p className="text-xs text-[#181715]/60 pt-2 border-t border-[#181715]/10">
                Monday – Saturday: 10:00 AM – 7:30 PM · Sunday: By Prior Appointment
              </p>
            </div>
          </div>

          {/* Right Appointment Booking Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#181715]/12 rounded-sm p-6 sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="patient-name" className="block text-xs font-semibold text-[#181715]/80 mb-2">
                    Patient Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#9F7C38] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="patient-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setSubmittedUrl(null);
                      }}
                      placeholder="Aarav Sharma"
                      className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-[#181715]/18 rounded-sm text-[#181715] placeholder:text-[#181715]/40 focus:outline-none focus:border-[#9F7C38]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="patient-phone" className="block text-xs font-semibold text-[#181715]/80 mb-2">
                    Phone / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#9F7C38] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setSubmittedUrl(null);
                      }}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-[#181715]/18 rounded-sm text-[#181715] placeholder:text-[#181715]/40 focus:outline-none focus:border-[#9F7C38] tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="patient-treatment" className="block text-xs font-semibold text-[#181715]/80 mb-2">
                    Treatment Interest *
                  </label>
                  <select
                    id="patient-treatment"
                    value={treatment}
                    onChange={(e) => {
                      setTreatment(e.target.value);
                      setSubmittedUrl(null);
                    }}
                    className="w-full px-3.5 py-3 text-sm bg-white border border-[#181715]/18 rounded-sm text-[#181715] focus:outline-none focus:border-[#9F7C38]"
                  >
                    {TREATMENTS.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="patient-date" className="block text-xs font-semibold text-[#181715]/80 mb-2">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#9F7C38] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="patient-date"
                      type="date"
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        setSubmittedUrl(null);
                      }}
                      className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-[#181715]/18 rounded-sm text-[#181715] focus:outline-none focus:border-[#9F7C38] tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="patient-notes" className="block text-xs font-semibold text-[#181715]/80 mb-2">
                  Skin or Hair Concern (Optional)
                </label>
                <textarea
                  id="patient-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    setSubmittedUrl(null);
                  }}
                  placeholder="Briefly share your skin goals, hair thinning timeline, or preferred consultation time..."
                  className="w-full px-3.5 py-3 text-sm bg-white border border-[#181715]/18 rounded-sm text-[#181715] placeholder:text-[#181715]/40 focus:outline-none focus:border-[#9F7C38] resize-none"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-sm font-medium text-[#991B1B] bg-[#FEE2E2] border border-[#FCA5A5] px-4 py-2.5 rounded-sm">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-semibold text-white bg-[#1E8E49] hover:bg-[#19783D] rounded-sm transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E8E49]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                Confirm &amp; Continue on WhatsApp
              </button>

              {submittedUrl && (
                <div className="p-4 bg-[#F6F1E7] border border-[#C9A45C]/50 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-sm text-[#181715]">
                    <CheckCircle2 className="w-4 h-4 text-[#1E8E49] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      Your pre-filled WhatsApp message for <strong>{treatment}</strong> is ready.
                    </span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B0B0C] bg-[#C9A45C] hover:bg-[#DFC07C] rounded-sm whitespace-nowrap shrink-0"
                  >
                    Open WhatsApp Now
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
