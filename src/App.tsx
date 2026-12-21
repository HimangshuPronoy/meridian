import { useState, useEffect, useCallback } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Header, type PageView } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { HealthCoverageSection, LifeSupplementalSection } from './components/CoverageSections';
import { ProcessSection } from './components/ProcessSection';
import { IntakeFormSection } from './components/IntakeFormSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ClosingCtaSection } from './components/ClosingCtaSection';
import { LegalPages } from './components/LegalPages';
import { Footer } from './components/Footer';
import type { CoverageInterest } from './data/siteData';

function viewFromHash(): PageView {
  const hash = window.location.hash;
  if (hash === '#/privacy') return 'privacy';
  if (hash === '#/terms') return 'terms';
  return 'home';
}

export default function App() {
  const [view, setView] = useState<PageView>(viewFromHash);
  const [activeSection, setActiveSection] = useState<string>('coverage');
  const [selectedInterest, setSelectedInterest] = useState<CoverageInterest | null>(null);
  const [selectionNonce, setSelectionNonce] = useState(0);
  const [isFormInView, setIsFormInView] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onHash = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Track active header tab & whether the intake form is currently on screen
  useEffect(() => {
    if (view !== 'home') return;

    const sectionIds = ['coverage', 'health', 'life-supplemental', 'faq'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const formEl = document.getElementById('get-quotes');
    const formObserver = new IntersectionObserver(
      ([entry]) => setIsFormInView(entry.isIntersecting),
      { threshold: 0.12 }
    );
    if (formEl) formObserver.observe(formEl);

    const onScroll = () => setPastHero(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      sectionObserver.disconnect();
      formObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [view]);

  const navigate = useCallback(
    (nextView: PageView, sectionId?: string) => {
      if (nextView === 'privacy') {
        window.location.hash = '#/privacy';
        setView('privacy');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (nextView === 'terms') {
        window.location.hash = '#/terms';
        setView('terms');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const wasAway = view !== 'home';
      if (wasAway) {
        window.location.hash = '';
        setView('home');
      }

      if (sectionId) {
        if (['coverage', 'health', 'life-supplemental', 'faq'].includes(sectionId)) {
          setActiveSection(sectionId);
        }
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        }, wasAway ? 80 : 0);
      } else {
        setActiveSection('coverage');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [view]
  );

  const handleSelectInterest = useCallback(
    (interest?: CoverageInterest) => {
      if (interest) {
        setSelectedInterest(interest);
        setSelectionNonce((n) => n + 1);
      }
      navigate('home', 'get-quotes');
    },
    [navigate]
  );

  const showMobileBar = view === 'home' && pastHero && !isFormInView && !formSubmitted;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#10243E]">
        <Header
          activeView={view}
          activeSection={activeSection}
          onNavigate={navigate}
        />

        {view === 'home' ? (
          <main>
            <HeroSection
              onSelectInterest={handleSelectInterest}
              onSeeHowItWorks={() => navigate('home', 'how-it-works')}
            />
            <TrustBar />
            <ProcessSection onStartQuote={() => navigate('home', 'get-quotes')} />
            <IntakeFormSection
              preselectedInterest={selectedInterest}
              selectionNonce={selectionNonce}
              onOpenPrivacy={() => navigate('privacy')}
              onBackHome={() => navigate('home', 'coverage')}
              onSubmittedChange={setFormSubmitted}
            />
            <HealthCoverageSection onSelectInterest={handleSelectInterest} />
            <LifeSupplementalSection onSelectInterest={handleSelectInterest} />
            <TestimonialsSection />
            <FaqSection />
            <ClosingCtaSection onStartQuote={() => navigate('home', 'get-quotes')} />
          </main>
        ) : (
          <LegalPages
            activeTab={view}
            onSwitchTab={(tab) => navigate(tab)}
            onBackHome={navigate}
          />
        )}

        <Footer onNavigate={navigate} />

        {/* Mobile Sticky Bottom CTA Bar (hides when already viewing the form or legal tabs) */}
        <AnimatePresence>
          {showMobileBar && (
            <motion.div
              initial={{ y: 90, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 90, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DCE6F2] bg-white/95 backdrop-blur-md px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(15,50,92,0.18)] lg:hidden"
            >
              <button
                type="button"
                onClick={() => navigate('home', 'get-quotes')}
                className="flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-[8px] bg-[#1D63B8] px-4 py-3 text-[14.5px] sm:text-[15px] font-semibold text-white shadow-[0_4px_12px_rgba(29,99,184,0.28)] active:bg-[#154F97]"
              >
                <span className="min-[390px]:hidden">Get Free Quotes</span>
                <span className="hidden min-[390px]:inline">Get Quotes — Free Check</span>
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
