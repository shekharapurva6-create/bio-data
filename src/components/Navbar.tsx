import React, { useState } from 'react';
import { FileDown, Printer, Share2, Menu, X } from 'lucide-react';
import { BIODATA } from '../data/biodata';

interface NavbarProps {
  onDownloadPdf: () => void;
  onPrint: () => void;
  onShare: () => void;
  isGeneratingPdf: boolean;
}

const NAV_LINKS = [
  { label: 'Profile', href: '#profile' },
  { label: 'Personal', href: '#personal-details' },
  { label: 'Education', href: '#education' },
  { label: 'Family', href: '#family-background' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onDownloadPdf,
  onPrint,
  onShare,
  isGeneratingPdf,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#D4AF37]/30 bg-[#FFF8E9]/90 backdrop-blur-md no-print">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <a
          href="#profile"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37] bg-[#F3E8D2]/70 font-display text-xs font-semibold tracking-wider text-[#851525] transition-colors group-hover:bg-[#851525] group-hover:text-[#FFF8E9]">
            {BIODATA.intro.emblemInitials}
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm sm:text-base font-semibold text-[#68101C]">
              Shruti Kumari Verma
            </span>
            <span className="block font-serifLabel text-[11px] uppercase tracking-[0.2em] text-[#851525]">
              Matrimonial Biodata
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-serifLabel text-sm font-semibold uppercase tracking-[0.14em] text-[#5D2A30] transition-colors hover:text-[#851525]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isGeneratingPdf}
            title="Download Biodata as PDF"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#851525] bg-[#851525] px-3.5 py-1.5 text-xs font-medium text-[#FFF8E9] transition hover:bg-[#68101C] disabled:opacity-60"
          >
            <FileDown className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>{isGeneratingPdf ? 'Preparing...' : 'PDF'}</span>
          </button>
          <button
            type="button"
            onClick={onPrint}
            title="Print Biodata"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/70 bg-[#FFF8E9] px-3 py-1.5 text-xs font-medium text-[#68101C] transition hover:bg-[#F3E8D2]"
          >
            <Printer className="h-3.5 w-3.5 text-[#851525]" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={onShare}
            title="Share Profile"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/70 bg-[#FFF8E9] px-3 py-1.5 text-xs font-medium text-[#68101C] transition hover:bg-[#F3E8D2]"
          >
            <Share2 className="h-3.5 w-3.5 text-[#851525]" />
            <span>Share</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#D4AF37]/60 p-2 text-[#68101C]"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D4AF37]/25 bg-[#FFF8E9] px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-[#D4AF37]/25 bg-[#F3E8D2]/40 px-3 py-2 text-center font-serifLabel text-sm font-semibold uppercase tracking-[0.14em] text-[#68101C]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onDownloadPdf();
              }}
              disabled={isGeneratingPdf}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#851525] px-3 py-2 text-xs font-medium text-[#FFF8E9]"
            >
              <FileDown className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{isGeneratingPdf ? 'Preparing...' : 'Download PDF'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onPrint();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/70 px-3.5 py-2 text-xs font-medium text-[#68101C]"
            >
              <Printer className="h-3.5 w-3.5 text-[#851525]" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onShare();
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/70 px-3.5 py-2 text-xs font-medium text-[#68101C]"
            >
              <Share2 className="h-3.5 w-3.5 text-[#851525]" />
              <span>Share</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
