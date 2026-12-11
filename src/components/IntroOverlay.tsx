import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BIODATA } from '../data/biodata';
import { FloralCornerOrnament, GoldenDivider } from './Ornaments';

interface IntroOverlayProps {
  visible: boolean;
  onExplore: () => void;
}

export const IntroOverlay: React.FC<IntroOverlayProps> = ({
  visible,
  onExplore,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ivory-texture p-4 sm:p-8 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Matrimonial Biodata Introduction"
        >
          {/* Animated outer golden ornamental frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="relative w-full max-w-2xl rounded-2xl border border-[#D4AF37]/65 bg-[#FFF8E9]/95 px-6 py-12 sm:px-14 sm:py-16 shadow-editorial text-center"
          >
            {/* Inner subtle double border */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.25 }}
              className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF37]/30"
            />

            {/* Floral corner ornaments */}
            <FloralCornerOrnament
              position="top-left"
              className="absolute top-2.5 left-2.5 w-11 h-11 sm:w-14 sm:h-14"
            />
            <FloralCornerOrnament
              position="top-right"
              className="absolute top-2.5 right-2.5 w-11 h-11 sm:w-14 sm:h-14"
            />
            <FloralCornerOrnament
              position="bottom-left"
              className="absolute bottom-2.5 left-2.5 w-11 h-11 sm:w-14 sm:h-14"
            />
            <FloralCornerOrnament
              position="bottom-right"
              className="absolute bottom-2.5 right-2.5 w-11 h-11 sm:w-14 sm:h-14"
            />

            {/* Circular golden profile emblem */}
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="mx-auto mb-6 relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center"
            >
              <motion.svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1.2"
                  strokeDasharray="340"
                  initial={{ strokeDashoffset: 340 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.3, ease: 'easeInOut', delay: 0.2 }}
                />
                <circle
                  cx="60"
                  cy="60"
                  r="47"
                  fill="#F3E8D2"
                  fillOpacity="0.45"
                  stroke="#D4AF37"
                  strokeWidth="0.75"
                  strokeDasharray="3 4"
                />
              </motion.svg>
              <div className="relative z-10 flex flex-col items-center justify-center">
                <span className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#851525]">
                  {BIODATA.intro.emblemInitials}
                </span>
                <span className="mt-0.5 h-[1px] w-7 bg-[#D4AF37]" />
              </div>
            </motion.div>

            {/* Heading: MATRIMONIAL BIODATA */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="font-serifLabel text-xs sm:text-sm font-semibold uppercase tracking-[0.38em] text-[#851525]"
            >
              {BIODATA.intro.heading}
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#68101C] tracking-tight"
            >
              {BIODATA.intro.name}
            </motion.h1>

            <GoldenDivider className="mt-5 mb-7" />

            {/* Explore Profile CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <button
                type="button"
                onClick={onExplore}
                className="group inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/80 bg-[#851525] px-8 py-3.5 text-sm sm:text-base font-medium tracking-wide text-[#FFF8E9] shadow-lg transition-all duration-300 hover:bg-[#68101C] hover:shadow-goldGlow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <span>{BIODATA.intro.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
