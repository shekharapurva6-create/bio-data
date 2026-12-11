import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { BIODATA } from './data/biodata';
import { FloatingParticles, GoldenDivider } from './components/Ornaments';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PersonalDetailsSection } from './components/PersonalDetailsSection';
import { EducationSection } from './components/EducationSection';
import { FamilySection } from './components/FamilySection';
import { ContactSection } from './components/ContactSection';
import { BiodataPdfTemplate } from './components/BiodataPdfTemplate';
import { BackToTop } from './components/BackToTop';
import {
  generateBiodataPdf,
  prepareCoverCroppedPhoto,
} from './utils/pdfGenerator';

const CUSTOM_PHOTO_STORAGE_KEY = 'shruti_biodata_custom_photo';

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isContactVisible, setIsContactVisible] = useState(true);
  const [photoSrc, setPhotoSrc] = useState<string>(() => {
    try {
      return (
        localStorage.getItem(CUSTOM_PHOTO_STORAGE_KEY) ||
        BIODATA.hero.defaultPhotoPath
      );
    } catch {
      return BIODATA.hero.defaultPhotoPath;
    }
  });
  const [croppedPdfPhoto, setCroppedPdfPhoto] = useState<string>(photoSrc);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const pdfTemplateRef = useRef<HTMLDivElement>(null);

  const isCustomPhoto = photoSrc !== BIODATA.hero.defaultPhotoPath;

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Keep pre-cropped PDF image synced whenever photoSrc changes
  useEffect(() => {
    let active = true;
    prepareCoverCroppedPhoto(photoSrc, 600, 750).then((cropped) => {
      if (active) setCroppedPdfPhoto(cropped);
    });
    return () => {
      active = false;
    };
  }, [photoSrc]);

  // Prevent background scroll while intro is active
  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  const handleExploreProfile = () => {
    setShowIntro(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplacePhoto = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (result) {
        setPhotoSrc(result);
        try {
          localStorage.setItem(CUSTOM_PHOTO_STORAGE_KEY, result);
        } catch {
          // Ignore storage quota errors for large custom images
        }
        showToast('Profile photograph updated.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = () => {
    setPhotoSrc(BIODATA.hero.defaultPhotoPath);
    try {
      localStorage.removeItem(CUSTOM_PHOTO_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    showToast('Restored original profile photograph.');
  };

  const handleDownloadPdf = async () => {
    if (!pdfTemplateRef.current || isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      const freshCrop = await prepareCoverCroppedPhoto(photoSrc, 600, 750);
      setCroppedPdfPhoto(freshCrop);
      await generateBiodataPdf(pdfTemplateRef.current);
      showToast('Matrimonial biodata PDF downloaded.');
    } catch {
      showToast('Could not generate PDF. Please try Print Biodata.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    if (showIntro) {
      setShowIntro(false);
    }
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleShare = async () => {
    const shareTitle = `${BIODATA.intro.name} — Matrimonial Biodata`;
    const shareText = `Matrimonial Biodata of ${BIODATA.intro.name}\nDOB: 02/06/2003 | Height: 5'4"\nEducation: B.Sc. (Zoology Honours), A.N.M. Training\nSaharsa, Bihar`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareTitle}\n${shareText}\n${shareUrl}`);
      showToast('Profile details and link copied to clipboard.');
    } catch {
      showToast('Copy the page URL from your browser address bar to share.');
    }
  };

  return (
    <div className="min-h-screen bg-ivory-texture text-[#3D161B] relative">
      <FloatingParticles />

      {/* Opening Full-Screen Introduction */}
      <IntroOverlay visible={showIntro} onExplore={handleExploreProfile} />

      {/* Main Content */}
      <div className="relative z-10">
        <Navbar
          onDownloadPdf={handleDownloadPdf}
          onPrint={handlePrint}
          onShare={handleShare}
          isGeneratingPdf={isGeneratingPdf}
        />

        <main className="pb-16">
          <HeroSection
            isRevealed={!showIntro}
            photoSrc={photoSrc}
            isCustomPhoto={isCustomPhoto}
            onReplacePhoto={handleReplacePhoto}
            onResetPhoto={handleResetPhoto}
            onDownloadPdf={handleDownloadPdf}
            onPrint={handlePrint}
            onShare={handleShare}
            isGeneratingPdf={isGeneratingPdf}
          />

          <div className="mx-auto max-w-5xl px-4">
            <GoldenDivider />
          </div>

          <PersonalDetailsSection />

          <div className="mx-auto max-w-5xl px-4">
            <GoldenDivider />
          </div>

          <EducationSection />

          <div className="mx-auto max-w-5xl px-4">
            <GoldenDivider />
          </div>

          <FamilySection />

          <div className="mx-auto max-w-5xl px-4">
            <GoldenDivider />
          </div>

          <ContactSection
            isContactVisible={isContactVisible}
            onToggleContactVisibility={() =>
              setIsContactVisible((prev) => !prev)
            }
          />
        </main>

        {/* Refined Editorial Footer */}
        <footer className="border-t border-[#D4AF37]/35 bg-[#F3E8D2]/45 py-8 px-4 text-center">
          <div className="mx-auto max-w-4xl">
            <p className="font-serifLabel text-xs sm:text-sm uppercase tracking-[0.28em] text-[#851525]">
              Matrimonial Biodata &bull; {BIODATA.intro.name}
            </p>
            <p className="mt-1.5 text-xs text-[#6E4449]">
              Prepared for respectful family introduction &amp; matrimonial correspondence.
            </p>
            <button
              type="button"
              onClick={() => setShowIntro(true)}
              className="no-print mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#851525] underline decoration-[#D4AF37]/70 underline-offset-4 hover:text-[#68101C]"
            >
              <Sparkles className="h-3 w-3 text-[#D4AF37]" />
              <span>Replay Opening Presentation</span>
            </button>

            <div className="mt-5 border-t border-[#D4AF37]/25 pt-4">
              <p className="text-xs text-[#6E4449]">
                Website built by{' '}
                <a
                  href="https://www.nexgenai.website/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#851525] underline decoration-[#D4AF37]/80 underline-offset-4 transition-colors hover:text-[#68101C]"
                >
                  Team NexGenAi
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Off-screen A4 PDF Template */}
      <BiodataPdfTemplate
        ref={pdfTemplateRef}
        croppedPhotoSrc={croppedPdfPhoto}
        isContactVisible={isContactVisible}
      />

      <BackToTop />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#D4AF37] bg-[#68101C] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFF8E9] shadow-lg no-print"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
