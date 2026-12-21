import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Menu, X } from 'lucide-react';
import { MeridianLogo } from './MeridianBrand';

export type PageView = 'home' | 'privacy' | 'terms';

interface HeaderProps {
  activeView: PageView;
  activeSection?: string;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

const NAV_TABS: { label: string; view: PageView; sectionId: string }[] = [
  { label: 'Coverage', view: 'home', sectionId: 'coverage' },
  { label: 'Health (ACA+Private)', view: 'home', sectionId: 'health' },
  { label: 'Life & Supplemental', view: 'home', sectionId: 'life-supplemental' },
  { label: 'FAQ', view: 'home', sectionId: 'faq' },
];

export function Header({ activeView, activeSection = 'coverage', onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onOutside);
    };
  }, [mobileOpen]);

  const handleClick = (view: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || mobileOpen
          ? 'shadow-[0_1px_0_0_#dce6f2,0_8px_24px_-16px_rgba(15,50,92,0.16)]'
          : ''
      }`}
    >
      <div className="mx-auto flex h-[68px] sm:h-[76px] max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleClick('home', 'coverage')}
          className="shrink-0 text-left focus-visible:outline-2"
          aria-label="Meridian Coverage Group LLC home"
        >
          <MeridianLogo compact />
        </button>

        {/* Desktop Nav Tabs */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_TABS.map((tab) => {
            const isActive = activeView === 'home' && activeSection === tab.sectionId;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => handleClick(tab.view, tab.sectionId)}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-[6px] px-3.5 py-2 text-[14.5px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#EEF5FC] text-[#1D63B8]'
                    : 'text-[#314761] hover:bg-[#F4F7FB] hover:text-[#1D63B8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {activeView !== 'home' && (
            <button
              type="button"
              onClick={() => handleClick('home', 'coverage')}
              className="rounded-[6px] px-3.5 py-2 text-[14px] font-semibold text-[#1D63B8] hover:bg-[#EEF5FC]"
            >
              Back to Home
            </button>
          )}
          <button
            type="button"
            onClick={() => handleClick('home', 'get-quotes')}
            className="group inline-flex items-center gap-1.5 rounded-[6px] bg-[#1D63B8] px-5 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_2px_8px_rgba(29,99,184,0.22)] transition-all hover:bg-[#154F97] hover:shadow-[0_6px_16px_rgba(29,99,184,0.3)] active:scale-[0.985]"
          >
            <span>Get Quotes</span>
            <ChevronRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2.4}
            />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => handleClick('home', 'get-quotes')}
            className="hidden sm:inline-flex items-center gap-1 rounded-[6px] bg-[#1D63B8] px-3.5 py-2 text-[13.5px] font-semibold text-white"
          >
            Get Quotes
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#dce6f2] bg-white text-[#10243E] active:bg-[#F4F7FB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-[#dce6f2] bg-white lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-1 px-4 py-4">
              {NAV_TABS.map((tab) => {
                const isActive = activeView === 'home' && activeSection === tab.sectionId;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    onClick={() => handleClick(tab.view, tab.sectionId)}
                    className={`flex min-h-[48px] w-full items-center justify-between rounded-[10px] px-4 py-3 text-left text-[15.5px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#EEF5FC] text-[#1D63B8]'
                        : 'text-[#10243E] hover:bg-[#F4F7FB]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <ChevronRight className="h-4 w-4 text-[#1D63B8]" />
                  </button>
                );
              })}

              <div className="my-2 border-t border-[#e7eef6]" />

              <div className="grid grid-cols-2 gap-2 px-1 py-1">
                <button
                  type="button"
                  onClick={() => handleClick('privacy')}
                  className={`min-h-[44px] rounded-[8px] border px-2 text-[13px] sm:text-[14px] font-medium transition-colors ${
                    activeView === 'privacy'
                      ? 'border-[#1D63B8] bg-[#EEF5FC] text-[#1D63B8]'
                      : 'border-[#DCE6F2] bg-[#F8FAFD] text-[#314761]'
                  }`}
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => handleClick('terms')}
                  className={`min-h-[44px] rounded-[8px] border px-2 text-[13px] sm:text-[14px] font-medium transition-colors ${
                    activeView === 'terms'
                      ? 'border-[#1D63B8] bg-[#EEF5FC] text-[#1D63B8]'
                      : 'border-[#DCE6F2] bg-[#F8FAFD] text-[#314761]'
                  }`}
                >
                  Terms of Service
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleClick('home', 'get-quotes')}
                className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-[8px] bg-[#1D63B8] px-5 py-3 text-[15.5px] font-semibold text-white shadow-[0_4px_14px_rgba(29,99,184,0.24)] active:bg-[#154F97]"
              >
                <span>Get Quotes</span>
                <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
