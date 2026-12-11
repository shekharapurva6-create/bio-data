import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface CornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}

export const FloralCornerOrnament: React.FC<CornerProps> = ({
  position,
  className = 'w-12 h-12 sm:w-16 sm:h-16',
}) => {
  const rotationMap: Record<CornerProps['position'], string> = {
    'top-left': 'rotate-0',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  };

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${rotationMap[position]} ${className}`}
    >
      {/* Outer framing lines */}
      <path
        d="M6 74V14C6 9.58172 9.58172 6 14 6H74"
        stroke="#D4AF37"
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      <path
        d="M12 68V18C12 14.6863 14.6863 12 18 12H68"
        stroke="#D4AF37"
        strokeWidth="0.75"
        strokeOpacity="0.55"
      />
      {/* Delicate botanical corner scroll */}
      <path
        d="M12 36C12 22 22 12 36 12"
        stroke="#D4AF37"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      <path
        d="M14 26C19 26 26 19 26 14"
        stroke="#851525"
        strokeWidth="0.85"
        strokeOpacity="0.45"
      />
      {/* Corner motif petals */}
      <path
        d="M16 16C20 15 24 17 25 21C21 20 19 18 16 16Z"
        fill="#D4AF37"
        fillOpacity="0.55"
      />
      <path
        d="M16 16C15 20 17 24 21 25C20 21 18 19 16 16Z"
        fill="#D4AF37"
        fillOpacity="0.55"
      />
      <circle cx="15" cy="15" r="2.2" fill="#D4AF37" fillOpacity="0.9" />
      <circle cx="38" cy="12" r="1.3" fill="#D4AF37" fillOpacity="0.75" />
      <circle cx="12" cy="38" r="1.3" fill="#D4AF37" fillOpacity="0.75" />
    </svg>
  );
};

interface DividerProps {
  className?: string;
  align?: 'center' | 'left';
}

export const GoldenDivider: React.FC<DividerProps> = ({
  className = '',
  align = 'center',
}) => {
  const prefersReduced = useReducedMotion();

  if (align === 'left') {
    return (
      <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
        <motion.div
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ originX: 0 }}
          className="h-[1px] w-20 sm:w-28 bg-gradient-to-r from-[#D4AF37] via-[#D4AF37]/70 to-transparent"
        />
        <span className="h-2 w-2 rotate-45 border border-[#D4AF37] bg-[#FFF8E9]" />
        <motion.div
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          style={{ originX: 0 }}
          className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-[#D4AF37]/70 to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <motion.div
        initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        style={{ originX: 1 }}
        className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-[#D4AF37] to-transparent"
      />
      <div className="flex items-center gap-1.5">
        <span className="h-1 w-1 rounded-full bg-[#D4AF37]/80" />
        <span className="h-2.5 w-2.5 rotate-45 border border-[#D4AF37] bg-[#851525]/10" />
        <span className="h-1 w-1 rounded-full bg-[#D4AF37]/80" />
      </div>
      <motion.div
        initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        style={{ originX: 0 }}
        className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-[#D4AF37] to-transparent"
      />
    </div>
  );
};

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="text-center mb-10 sm:mb-12"
    >
      <p className="font-serifLabel text-xs sm:text-sm uppercase tracking-[0.32em] text-[#851525] font-semibold mb-2">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#68101C] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base text-[#6E4449] max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
      <GoldenDivider className="mt-5" />
    </motion.div>
  );
};

const PARTICLE_POSITIONS = [
  { left: '8%', top: '18%', size: 4, duration: 9, delay: 0 },
  { left: '18%', top: '65%', size: 3, duration: 11, delay: 1.5 },
  { left: '32%', top: '28%', size: 5, duration: 13, delay: 0.8 },
  { left: '47%', top: '82%', size: 3, duration: 10, delay: 2.2 },
  { left: '63%', top: '20%', size: 4, duration: 12, delay: 0.4 },
  { left: '76%', top: '56%', size: 3, duration: 14, delay: 1.8 },
  { left: '88%', top: '34%', size: 5, duration: 11, delay: 0.6 },
  { left: '92%', top: '76%', size: 3, duration: 10, delay: 2.5 },
];

export const FloatingParticles: React.FC = () => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 no-print"
      aria-hidden="true"
    >
      {PARTICLE_POSITIONS.map((p, index) => (
        <motion.span
          key={index}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -24, 0],
            x: [0, index % 2 === 0 ? 10 : -10, 0],
            opacity: [0.16, 0.42, 0.16],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
          className="absolute rounded-full bg-[#D4AF37]"
        />
      ))}
    </div>
  );
};
