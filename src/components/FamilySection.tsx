import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BIODATA } from '../data/biodata';
import { FloralCornerOrnament, SectionHeading } from './Ornaments';

export const FamilySection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="family-background"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <SectionHeading
        eyebrow="Lineage & Household"
        title="Family Background"
        subtitle="Respected family members and their occupations."
      />

      <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-[#FFF8E9] shadow-editorial print-break-inside-avoid">
        <FloralCornerOrnament
          position="top-left"
          className="hidden sm:block absolute top-2 left-2 w-10 h-10 opacity-75"
        />
        <FloralCornerOrnament
          position="top-right"
          className="hidden sm:block absolute top-2 right-2 w-10 h-10 opacity-75"
        />

        {/* Desktop & Tablet Structured Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#851525] text-[#FFF8E9]">
                <th className="py-4 pl-8 pr-4 font-serifLabel text-sm font-semibold uppercase tracking-[0.18em] w-1/4">
                  Relation
                </th>
                <th className="py-4 px-4 font-serifLabel text-sm font-semibold uppercase tracking-[0.18em] w-1/3">
                  Name / Details
                </th>
                <th className="py-4 pl-4 pr-8 font-serifLabel text-sm font-semibold uppercase tracking-[0.18em]">
                  Occupation
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF37]/30">
              {BIODATA.familyBackground.map((member, index) => (
                <motion.tr
                  key={member.relation}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`transition-colors hover:bg-[#F3E8D2]/55 print-full-opacity ${
                    index % 2 === 1 ? 'bg-[#F3E8D2]/25' : 'bg-[#FFF8E9]'
                  }`}
                >
                  <td className="py-4 pl-8 pr-4 font-serifLabel text-base font-semibold tracking-wide text-[#851525]">
                    {member.relation}
                  </td>
                  <td className="py-4 px-4 text-sm sm:text-base font-medium text-[#3D161B]">
                    {member.name}
                  </td>
                  <td className="py-4 pl-4 pr-8 text-sm sm:text-base text-[#5D2A30]">
                    {member.occupation ? member.occupation : '—'}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile-friendly Stacked Cards */}
        <div className="md:hidden divide-y divide-[#D4AF37]/30">
          {BIODATA.familyBackground.map((member, index) => (
            <motion.div
              key={member.relation}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`p-5 print-full-opacity ${
                index % 2 === 1 ? 'bg-[#F3E8D2]/30' : 'bg-[#FFF8E9]'
              }`}
            >
              <p className="font-serifLabel text-xs font-semibold uppercase tracking-[0.2em] text-[#851525]">
                {member.relation}
              </p>
              <p className="mt-1 font-display text-lg font-medium text-[#3D161B]">
                {member.name}
              </p>
              {member.occupation && (
                <p className="mt-1 text-sm text-[#5D2A30] leading-relaxed">
                  <span className="font-medium text-[#68101C]">Occupation: </span>
                  {member.occupation}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
