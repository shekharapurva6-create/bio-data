import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, MapPin, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { BIODATA } from '../data/biodata';
import { FloralCornerOrnament, SectionHeading } from './Ornaments';

interface ContactSectionProps {
  isContactVisible: boolean;
  onToggleContactVisibility: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  isContactVisible,
  onToggleContactVisibility,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <SectionHeading
        eyebrow="Family Communication"
        title="Contact Information"
        subtitle="Direct family contact details for matrimonial correspondence."
      />

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-3xl rounded-3xl border border-[#D4AF37]/55 bg-[#FFF8E9] p-6 sm:p-10 shadow-editorial print-break-inside-avoid print-full-opacity"
      >
        <FloralCornerOrnament
          position="top-left"
          className="absolute top-2.5 left-2.5 w-10 h-10 sm:w-12 sm:h-12"
        />
        <FloralCornerOrnament
          position="top-right"
          className="absolute top-2.5 right-2.5 w-10 h-10 sm:w-12 sm:h-12"
        />
        <FloralCornerOrnament
          position="bottom-left"
          className="absolute bottom-2.5 left-2.5 w-10 h-10 sm:w-12 sm:h-12"
        />
        <FloralCornerOrnament
          position="bottom-right"
          className="absolute bottom-2.5 right-2.5 w-10 h-10 sm:w-12 sm:h-12"
        />

        {/* Privacy Toggle Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/30 pb-5 mb-6">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#68101C]">
            <ShieldCheck className="h-4 w-4 text-[#851525]" />
            <span className="font-medium">
              {isContactVisible
                ? 'Contact details are currently visible'
                : 'Privacy mode active — details masked'}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleContactVisibility}
            aria-pressed={!isContactVisible}
            className="no-print inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/80 bg-[#F3E8D2]/70 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#68101C] transition hover:bg-[#F3E8D2]"
          >
            {isContactVisible ? (
              <>
                <EyeOff className="h-3.5 w-3.5 text-[#851525]" />
                <span>Hide Contact Details</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-[#851525]" />
                <span>Reveal Contact Details</span>
              </>
            )}
          </button>
        </div>

        {/* Contact Grid */}
        <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Phone Number */}
          <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#F3E8D2]/35 p-5">
            <div className="flex items-center gap-2.5 text-[#851525]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#FFF8E9]">
                <Phone className="h-4 w-4" />
              </span>
              <span className="font-serifLabel text-sm font-semibold uppercase tracking-[0.18em]">
                Phone Number
              </span>
            </div>

            <p className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#3D161B]">
              {isContactVisible
                ? BIODATA.contact.phone
                : BIODATA.contact.maskedPhone}
            </p>

            <div className="mt-4 no-print">
              {isContactVisible ? (
                <a
                  href={`tel:${BIODATA.contact.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/75 bg-[#851525] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFF8E9] shadow-sm transition hover:bg-[#68101C]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Call Now</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onToggleContactVisibility}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/75 bg-[#FFF8E9] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#68101C] transition hover:bg-[#F3E8D2]"
                >
                  <Eye className="h-3.5 w-3.5 text-[#851525]" />
                  <span>Reveal to Call Now</span>
                </button>
              )}
            </div>
          </div>

          {/* Address */}
          <div className="rounded-2xl border border-[#D4AF37]/35 bg-[#F3E8D2]/35 p-5">
            <div className="flex items-center gap-2.5 text-[#851525]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#FFF8E9]">
                <MapPin className="h-4 w-4" />
              </span>
              <span className="font-serifLabel text-sm font-semibold uppercase tracking-[0.18em]">
                Address
              </span>
            </div>

            <p className="mt-3 font-display text-lg sm:text-xl font-medium leading-snug text-[#3D161B]">
              {isContactVisible
                ? BIODATA.contact.address
                : BIODATA.contact.maskedAddress}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#6E4449]">
              Saharsa District, Bihar
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
