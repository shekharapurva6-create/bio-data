import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BIODATA } from '../data/biodata';
import { SectionHeading } from './Ornaments';

export const PersonalDetailsSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="personal-details"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <SectionHeading
        eyebrow="Individual Profile"
        title="Personal Details"
        subtitle="Essential personal, cultural, and physical attributes."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
        {BIODATA.personalDetails.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.05,
              ease: 'easeOut',
            }}
            className="group relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 rounded-2xl border border-[#D4AF37]/40 bg-[#FFF8E9] px-5 py-4 shadow-sm transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#F3E8D2]/35 hover:shadow-md print-break-inside-avoid print-full-opacity"
          >
            {/* Subtle left golden accent */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-3.5 bottom-3.5 w-[3px] rounded-r-full bg-[#D4AF37]/60 transition-colors group-hover:bg-[#851525]"
            />
            <span className="pl-2 font-serifLabel text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-[#851525]">
              {item.label}
            </span>
            <span className="pl-2 sm:pl-0 text-sm sm:text-base font-medium text-[#3D161B] sm:text-right">
              {item.value}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
