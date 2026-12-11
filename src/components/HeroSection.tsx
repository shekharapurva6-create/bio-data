import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FileDown,
  Printer,
  Share2,
  Camera,
  RotateCcw,
  ChevronDown,
} from 'lucide-react';
import { BIODATA } from '../data/biodata';
import { FloralCornerOrnament, GoldenDivider } from './Ornaments';

interface HeroSectionProps {
  isRevealed: boolean;
  photoSrc: string;
  isCustomPhoto: boolean;
  onReplacePhoto: (file: File) => void;
  onResetPhoto: () => void;
  onDownloadPdf: () => void;
  onPrint: () => void;
  onShare: () => void;
  isGeneratingPdf: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isRevealed,
  photoSrc,
  isCustomPhoto,
  onReplacePhoto,
  onResetPhoto,
  onDownloadPdf,
  onPrint,
  onShare,
  isGeneratingPdf,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const prefersReduced = useReducedMotion();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onReplacePhoto(file);
    }
    e.target.value = '';
  };

  const nameWords = BIODATA.hero.name.split(' ');

  return (
    <section
      id="profile"
      className="relative mx-auto max-w-6xl px-4 pt-8 pb-14 sm:px-6 sm:pt-12 sm:pb-20 lg:px-8"
    >
      {/* Editorial outer card container */}
      <div className="relative rounded-3xl border border-[#D4AF37]/45 bg-[#FFF8E9]/85 p-6 sm:p-10 lg:p-14 shadow-editorial print-break-inside-avoid">
        <FloralCornerOrnament
          position="top-left"
          className="absolute top-3 left-3 w-11 h-11 sm:w-14 sm:h-14"
        />
        <FloralCornerOrnament
          position="top-right"
          className="absolute top-3 right-3 w-11 h-11 sm:w-14 sm:h-14"
        />
        <FloralCornerOrnament
          position="bottom-left"
          className="absolute bottom-3 left-3 w-11 h-11 sm:w-14 sm:h-14"
        />
        <FloralCornerOrnament
          position="bottom-right"
          className="absolute bottom-3 right-3 w-11 h-11 sm:w-14 sm:h-14"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Large Portrait Photograph (Top on Mobile) */}
          <div className="order-1 lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.93 }}
              animate={
                isRevealed
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.93 }
              }
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[330px] sm:max-w-[360px] print-full-opacity"
            >
              {/* Soft outer champagne glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[34px] bg-gradient-to-br from-[#D4AF37]/20 via-transparent to-[#851525]/10 blur-xl"
              />

              {/* Rounded rectangular portrait frame with thin champagne-gold border */}
              <div className="relative rounded-[28px] border-[1.5px] border-[#D4AF37] bg-[#FFF8E9] p-2.5 portrait-frame-shadow">
                <div className="relative overflow-hidden rounded-[20px] border border-[#D4AF37]/45 bg-[#F3E8D2] aspect-[4/5]">
                  <img
                    src={photoSrc}
                    alt={BIODATA.hero.photoAlt}
                    className="h-full w-full object-cover object-[40%_16%]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Optional facility to replace photograph later */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 no-print">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Upload replacement profile photograph"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/60 bg-[#FFF8E9] px-3.5 py-1.5 text-xs font-medium text-[#68101C] transition hover:bg-[#F3E8D2]"
              >
                <Camera className="h-3.5 w-3.5 text-[#851525]" />
                <span>Replace Photo</span>
              </button>
              {isCustomPhoto && (
                <button
                  type="button"
                  onClick={onResetPhoto}
                  className="inline-flex items-center gap-1 rounded-full border border-[#851525]/30 bg-[#F3E8D2]/60 px-3 py-1.5 text-xs font-medium text-[#851525] transition hover:bg-[#F3E8D2]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset Original</span>
                </button>
              )}
            </div>
          </div>

          {/* RIGHT: Editorial Profile Header (Below photo on mobile) */}
          <div className="order-2 lg:col-span-7 text-center lg:text-left">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-serifLabel text-xs sm:text-sm font-semibold uppercase tracking-[0.34em] text-[#851525] print-full-opacity"
            >
              {BIODATA.hero.eyebrow}
            </motion.p>

            {/* Name reveal animation */}
            <h1 className="mt-3 font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.12] tracking-tight text-[#68101C]">
              {nameWords.map((word, idx) => (
                <motion.span
                  key={word + idx}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  animate={
                    isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.25 + idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-3 last:mr-0 print-full-opacity"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.6, delay: 0.52 }}
              className="mt-3 font-serifLabel text-xl sm:text-2xl italic font-medium text-[#851525] print-full-opacity"
            >
              {BIODATA.hero.subtitle}
            </motion.p>

            {/* Small golden ornamental divider */}
            <div className="my-5 flex justify-center lg:justify-start">
              <GoldenDivider align="left" />
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.6, delay: 0.62 }}
              className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed text-[#5C3439] print-full-opacity"
            >
              {BIODATA.hero.description}
            </motion.p>

            {/* Quick editorial highlights */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.6, delay: 0.72 }}
              className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-4 max-w-lg mx-auto lg:mx-0 print-full-opacity"
            >
              <div className="rounded-xl border border-[#D4AF37]/35 bg-[#F3E8D2]/55 px-3 py-2.5 text-center lg:text-left">
                <span className="block font-serifLabel text-[11px] uppercase tracking-[0.18em] text-[#851525]">
                  Date of Birth
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-medium text-[#4A1C22]">
                  02/06/2003
                </span>
              </div>
              <div className="rounded-xl border border-[#D4AF37]/35 bg-[#F3E8D2]/55 px-3 py-2.5 text-center lg:text-left">
                <span className="block font-serifLabel text-[11px] uppercase tracking-[0.18em] text-[#851525]">
                  Height
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-medium text-[#4A1C22]">
                  5&apos;4&quot; (5 ft 4 in)
                </span>
              </div>
              <div className="rounded-xl border border-[#D4AF37]/35 bg-[#F3E8D2]/55 px-3 py-2.5 text-center lg:text-left">
                <span className="block font-serifLabel text-[11px] uppercase tracking-[0.18em] text-[#851525]">
                  Hometown
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-medium text-[#4A1C22]">
                  Saharsa, Bihar
                </span>
              </div>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.6, delay: 0.82 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 no-print"
            >
              <button
                type="button"
                onClick={onDownloadPdf}
                disabled={isGeneratingPdf}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/80 bg-[#851525] px-6 py-3 text-sm font-medium text-[#FFF8E9] shadow-md transition-all hover:bg-[#68101C] hover:shadow-lg disabled:opacity-60"
              >
                <FileDown className="h-4 w-4 text-[#D4AF37]" />
                <span>
                  {isGeneratingPdf ? 'Generating PDF...' : 'Download Biodata PDF'}
                </span>
              </button>

              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/75 bg-[#FFF8E9] px-5 py-3 text-sm font-medium text-[#68101C] transition hover:bg-[#F3E8D2]"
              >
                <Printer className="h-4 w-4 text-[#851525]" />
                <span>Print Biodata</span>
              </button>

              <button
                type="button"
                onClick={onShare}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/75 bg-[#FFF8E9] px-5 py-3 text-sm font-medium text-[#68101C] transition hover:bg-[#F3E8D2]"
              >
                <Share2 className="h-4 w-4 text-[#851525]" />
                <span>Share Profile</span>
              </button>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-7 hidden lg:flex items-center gap-2 text-xs text-[#851525]/80 no-print"
            >
              <a
                href="#personal-details"
                className="inline-flex items-center gap-1.5 font-serifLabel uppercase tracking-[0.2em] hover:text-[#68101C]"
              >
                <span>Scroll to Complete Biodata</span>
                <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#D4AF37]" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
