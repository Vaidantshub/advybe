import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Info, MessageCircle } from 'lucide-react';
import { SERVICES } from '../data/advybeData';
import {
  validateContactForm,
  type ContactFormErrors as FormErrors,
  type ContactFormState as FormState,
} from '../utils/contactValidation';

const WHATSAPP_NUMBER = '919899298398';
const WHATSAPP_DISPLAY = '+91 98992 98398';

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

interface ContactSectionProps {
  preselectedService: string;
}

const BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000 – $12,000',
  '$12,000 – $25,000',
  '$25,000+',
  'Ongoing Retainer',
];

const DIRECT_CHANNELS = [
  {
    label: 'WhatsApp (Direct Inquiry)',
    value: WHATSAPP_DISPLAY,
    href: buildWhatsAppUrl('Hi AdVybe! I would like to discuss a project.'),
    live: true,
  },
  { label: 'Business Email (Placeholder)', value: 'hello@advybe.example', live: false },
  { label: 'Instagram (Placeholder)', value: '@advybe.studio (link pending)', live: false },
  { label: 'LinkedIn (Placeholder)', value: 'linkedin.com/company/advybe (link pending)', live: false },
];

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    service: preselectedService || '',
    budget: '',
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [channelNotice, setChannelNotice] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) setSubmittedUrl(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text = [
      'Hi AdVybe! New Project Inquiry:',
      `• Name: ${form.fullName.trim()}`,
      `• Business: ${form.businessName.trim()}`,
      `• Email: ${form.email.trim()}`,
      form.phone.trim() ? `• Phone: ${form.phone.trim()}` : null,
      `• Service: ${form.service}`,
      `• Budget: ${form.budget}`,
      `• Project: ${form.description.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(text);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      businessName: '',
      email: '',
      phone: '',
      service: '',
      budget: '',
      description: '',
    });
    setErrors({});
    setSubmittedUrl(null);
  };

  const inputBase =
    'mt-2 w-full border border-white/18 bg-[#050922]/85 px-4 py-3 text-sm text-[#F5F4F0] placeholder:text-[#B8C4E8]/55 transition-colors focus:border-[#FF6338] focus:outline-none';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="hairline-t py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#BFD2FF]">
                Project Inquiry
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white"
              >
                Tell Us About What{' '}
                <span className="font-editorial-italic font-normal text-[#BFD2FF]">
                  You&apos;re Building.
                </span>
              </h2>
              <p className="mt-5 max-w-[42ch] text-base leading-[1.6] text-[#DCE4FF]/80">
                Share your goals, timeline, and scope below. Submitting opens your pre-filled
                inquiry directly in WhatsApp so we can respond fast.
              </p>

              <div className="mt-8 flex items-start gap-3 border border-white/15 bg-[#070C30]/88 md:bg-[#070C30]/80 p-4 text-xs leading-[1.55] text-[#F5F4F0]/90 md:backdrop-blur-xs">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6338]" aria-hidden="true" />
                <div>
                  <span className="font-semibold">Direct WhatsApp Routing:</span> Inquiries send
                  directly to <span className="font-semibold text-white">{WHATSAPP_DISPLAY}</span>{' '}
                  via WhatsApp (no server database stores your form details).
                </div>
              </div>
            </div>

            <div className="border-t border-white/12 pt-8">
              <p className="font-display text-xs font-medium uppercase tracking-[0.14em] text-[#BFD2FF]/75">
                Direct Channels
              </p>
              <div className="mt-4 divide-y divide-white/10 border-b border-white/10">
                {DIRECT_CHANNELS.map((ch) =>
                  ch.live && ch.href ? (
                    <a
                      key={ch.label}
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between py-3.5 text-left transition-colors hover:text-[#FF6338]"
                    >
                      <div>
                        <span className="block text-[11px] uppercase tracking-[0.1em] text-[#BFD2FF]">
                          {ch.label}
                        </span>
                        <span className="mt-0.5 block font-display text-sm font-semibold text-white">
                          {ch.value}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FF6338]" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() =>
                        setChannelNotice(
                          `${ch.label}: "${ch.value}" is a placeholder until live agency handles are connected.`
                        )
                      }
                      className="flex w-full items-center justify-between py-3.5 text-left transition-colors hover:text-[#FF6338] cursor-pointer"
                    >
                      <div>
                        <span className="block text-[11px] uppercase tracking-[0.1em] text-[#9A9B9F]">
                          {ch.label}
                        </span>
                        <span className="mt-0.5 block font-display text-sm font-medium text-[#F5F4F0]">
                          {ch.value}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9A9B9F]" aria-hidden="true" />
                    </button>
                  )
                )}
              </div>
              {channelNotice && (
                <p role="status" className="mt-3 text-xs leading-[1.5] text-[#BFD2FF]/75">
                  {channelNotice}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-white/15 bg-[#070C30]/88 md:bg-[#070C30]/80 p-6 sm:p-10 md:backdrop-blur-sm">
              {submittedUrl ? (
                <div className="py-8" role="status">
                  <div className="flex items-center gap-3 text-[#F5F4F0]">
                    <CheckCircle2 className="h-6 w-6 text-[#FF6338]" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">
                      Inquiry Ready on WhatsApp
                    </h3>
                  </div>
                  <p className="mt-4 text-sm sm:text-base leading-[1.6] text-[#DCE4FF]/85">
                    We&apos;ve opened your pre-filled inquiry in WhatsApp for{' '}
                    <strong className="font-semibold text-white">{WHATSAPP_DISPLAY}</strong>. If
                    your browser blocked the popup, click the button below to send it now.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F4F0] px-6 py-3 font-display text-sm font-semibold text-[#080D34] transition-colors hover:bg-[#FF6338]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp ({WHATSAPP_DISPLAY})</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-white/25 px-5 py-3 font-display text-xs font-medium text-[#F5F4F0] hover:bg-[#F5F4F0] hover:text-[#080D34] cursor-pointer"
                    >
                      Edit or Reset Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block font-display text-xs font-medium uppercase tracking-[0.1em] text-[#F5F4F0]"
                      >
                        Full Name <span className="text-[#FF6338]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Alex Morgan"
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        className={inputBase}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF7A59]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="businessName"
                        className="block font-display text-xs font-medium uppercase tracking-[0.1em] text-[#F5F4F0]"
                      >
                        Business Name <span className="text-[#FF6338]">*</span>
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        placeholder="Your Brand or Company"
                        value={form.businessName}
                        onChange={(e) => handleChange('businessName', e.target.value)}
                        aria-invalid={Boolean(errors.businessName)}
                        className={inputBase}
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF7A59]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.businessName}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block font-display text-xs font-medium uppercase tracking-[0.1em] text-[#F5F4F0]"
                      >
                        Email Address <span className="text-[#FF6338]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className={inputBase}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF7A59]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-display text-xs font-medium uppercase tracking-[0.1em] text-[#F5F4F0]"
                      >
                        Phone Number <span className="text-[#BFD2FF]/70 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className={inputBase}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF7A59]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="service"
                        className="block font-display text-xs font-medium uppercase tracking-[0.1em] text-[#F5F4F0]"
                      >
                        Service Required <span className="text-[#FF6338]">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        className={inputBase}
                      >
                        <option value="">Select a discipline</option>
                        {SERVICES.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                        <option value="Full-Service Growth Partner">
                          Full-Service Growth Partner
                        </option>
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF7A59]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block font-display text-xs font-medium uppercase tracking-[0.1em] text-[#F5F4F0]"
                      >
                        Project Budget <span className="text-[#FF6338]">*</span>
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={form.budget}
                        onChange={(e) => handleChange('budget', e.target.value)}
                        aria-invalid={Boolean(errors.budget)}
                        className={inputBase}
                      >
                        <option value="">Select estimated range</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF7A59]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.budget}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block font-display text-xs font-medium uppercase tracking-[0.1em] text-[#F5F4F0]"
                    >
                      Project Description <span className="text-[#FF6338]">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      placeholder="Tell us about your brand, your growth objectives, and what timeline you have in mind..."
                      value={form.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      aria-invalid={Boolean(errors.description)}
                      className={inputBase}
                    />
                    {errors.description && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF7A59]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-[#BFD2FF]/75">
                      Opens WhatsApp directly to {WHATSAPP_DISPLAY}.
                    </span>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#F5F4F0] pl-6 pr-1.5 py-1.5 font-display text-sm font-semibold text-[#080D34] transition-colors hover:bg-[#FF6338] cursor-pointer"
                    >
                      <span>Send Inquiry on WhatsApp</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#080D34] text-[#F5F4F0] transition-transform duration-200 group-hover:rotate-45">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
