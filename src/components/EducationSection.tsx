import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { BIODATA } from '../data/biodata';
import { SectionHeading } from './Ornaments';

export const EducationSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
      className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <SectionHeading
        eyebrow="Academic Background"
        title="Educational Qualifications"
        subtitle="Academic milestones and professional healthcare training."
      />

      <div className="relative mx-auto max-w-3xl pl-6 sm:pl-10">
        {/* Animated Golden Vertical Connector */}
        <motion.div
          initial={prefersReduced ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          style={{ originY: 0 }}
          aria-hidden="true"
          className="absolute left-[18px] sm:left-[26px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/75 to-[#D4AF37]/20"
        />

        <div className="space-y-6">
          {BIODATA.education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={prefersReduced ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: 'easeOut',
              }}
              className="relative pl-6 sm:pl-8 print-break-inside-avoid print-full-opacity"
            >
              {/* Graduation Node */}
              <div className="absolute -left-[22px] sm:-left-[28px] top-4 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#D4AF37] bg-[#FFF8E9] shadow-sm">
                <GraduationCap className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-[#851525]" />
              </div>

              {/* Card */}
              <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#FFF8E9] p-5 sm:p-6 shadow-sm transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#F3E8D2]/30 hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#68101C]">
                    {edu.degree}
                  </h3>
                  {(edu.period || edu.status) && (
                    <span className="inline-flex items-center rounded-full border border-[#D4AF37]/60 bg-[#F3E8D2]/70 px-3 py-0.5 font-serifLabel text-xs sm:text-sm font-semibold tracking-wider text-[#851525]">
                      {edu.period || edu.status}
                    </span>
                  )}
                </div>

                {edu.institution && (
                  <p className="mt-1.5 text-sm sm:text-base text-[#5D2A30]">
                    {edu.institution}
                  </p>
                )}

                <p className="mt-2 text-xs sm:text-sm text-[#784A50]">
                  {edu.fullText}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
