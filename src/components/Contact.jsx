import { Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact({ selectedInquiry, onSelectInquiry }) {
  const { contact, ctas, meta } = portfolioData;

  const activeCta =
    selectedInquiry === 'project' ? ctas.startProject : ctas.hireMe;

  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    activeCta.emailSubject
  )}`;

  const hireMailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    ctas.hireMe.emailSubject
  )}`;

  const projectMailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    ctas.startProject.emailSubject
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#F4F1EC]/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="font-display text-4xl tracking-wide text-[#F4F1EC] uppercase sm:text-5xl"
            >
              {contact.heading}
            </h2>
            <div className="mt-4 h-0.5 w-12 bg-[#D7141A]" aria-hidden="true" />
            <p className="mt-6 text-base leading-relaxed text-[#A8A5A0]">
              Choose an option to pre-fill the email subject for your inquiry.
            </p>

            {/* Dual-audience action buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={hireMailto}
                onClick={() => onSelectInquiry('hire')}
                className={`border px-6 py-3.5 font-mono text-xs font-semibold tracking-widest uppercase transition-colors duration-200 ${
                  selectedInquiry === 'hire'
                    ? 'border-[#D7141A] bg-[#D7141A] text-[#F4F1EC]'
                    : 'border-[#F4F1EC]/25 bg-[#17171B] text-[#F4F1EC] hover:border-[#D7141A]'
                }`}
              >
                {ctas.hireMe.label}
              </a>

              <a
                href={projectMailto}
                onClick={() => onSelectInquiry('project')}
                className={`border px-6 py-3.5 font-mono text-xs font-semibold tracking-widest uppercase transition-colors duration-200 ${
                  selectedInquiry === 'project'
                    ? 'border-[#D7141A] bg-[#D7141A] text-[#F4F1EC]'
                    : 'border-[#F4F1EC]/25 bg-[#17171B] text-[#F4F1EC] hover:border-[#D7141A]'
                }`}
              >
                {ctas.startProject.label}
              </a>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {/* Active pre-filled subject preview */}
            <div className="border border-[#D7141A]/40 bg-[#17171B] p-6">
              <p className="font-mono text-xs tracking-wider text-[#D7141A] uppercase">
                Pre-filled email subject ({activeCta.audience})
              </p>
              <p className="mt-2 font-mono text-sm text-[#F4F1EC]">
                {activeCta.emailSubject}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={mailtoHref}
                className="group flex items-start gap-4 border border-[#F4F1EC]/15 bg-[#17171B]/60 p-6 transition-colors duration-200 hover:border-[#D7141A]"
              >
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#D7141A]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block font-mono text-xs tracking-wider text-[#A8A5A0] uppercase">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-sm font-medium text-[#F4F1EC] group-hover:text-[#D7141A]">
                    {contact.email}
                  </span>
                </div>
              </a>

              <a
                href={contact.phoneHref}
                className="group flex items-start gap-4 border border-[#F4F1EC]/15 bg-[#17171B]/60 p-6 transition-colors duration-200 hover:border-[#D7141A]"
              >
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#D7141A]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-mono text-xs tracking-wider text-[#A8A5A0] uppercase">
                    Phone ({contact.phoneHint})
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#F4F1EC] group-hover:text-[#D7141A]">
                    {contact.phoneDisplay}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EC]/10 pt-8 font-mono text-xs text-[#A8A5A0]">
          <span>{meta.name}</span>
          <span>{meta.title}</span>
        </footer>
      </div>
    </section>
  );
}
