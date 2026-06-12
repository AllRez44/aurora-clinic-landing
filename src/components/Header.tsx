import { useState, useEffect } from 'react';
import { Github, Menu, X, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Header() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Aurora Clinic */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center p-1.5 bg-gradient-to-br from-[#005CC8] to-[#34A853] rounded-xl shadow-sm">
              <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-white fill-none stroke-[2.5px]" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 4v16M4 12h16" />
                <path d="M7.5 12a4.5 4.5 0 0 1 4.5-4.5h0M16.5 12a4.5 4.5 0 0 1-4.5 4.5h0" className="opacity-80"/>
              </svg>
            </div>
            
            <div className="flex flex-col">
              <span className="font-extrabold text-[1.125rem] text-[#0b1c30] tracking-tight leading-none">Aurora Clinic</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#hero" className="text-[14px] font-medium text-slate-600 hover:text-[#005CC8] transition-colors">{t('header.overview')}</a>
            <a href="#demo" className="text-[14px] font-medium text-slate-600 hover:text-[#005CC8] transition-colors">{t('header.product')}</a>
            <a href="#features" className="text-[14px] font-medium text-slate-600 hover:text-[#005CC8] transition-colors">{t('header.features')}</a>
            <a href="#tech" className="text-[14px] font-medium text-slate-600 hover:text-[#005CC8] transition-colors">{t('header.tech')}</a>
          </nav>

          {/* Call to Action */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => i18n.changeLanguage(i18n.resolvedLanguage === 'pt' ? 'en' : 'pt')}
              className="px-3 py-2 text-[13px] font-bold text-slate-500 uppercase hover:bg-slate-100 hover:text-slate-700 rounded-lg transition-colors border border-slate-200"
            >
              {i18n.resolvedLanguage === 'pt' ? 'PT' : 'EN'}
            </button>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#005CC8] hover:bg-[#00459a] text-white rounded-lg text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <Github className="h-4 w-4" />
              <span>{t('header.github')}</span>
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => i18n.changeLanguage(i18n.resolvedLanguage === 'pt' ? 'en' : 'pt')}
              className="p-1.5 text-[13px] font-bold text-slate-500 uppercase hover:bg-slate-100 rounded-md border border-slate-200"
            >
              {i18n.resolvedLanguage === 'pt' ? 'PT' : 'EN'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -mr-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-100 bg-white shadow-xl absolute w-full left-0">
          <div className="px-4 py-4 space-y-2">
            <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">{t('header.overview')}</a>
            <a href="#demo" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">{t('header.product')}</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">{t('header.features')}</a>
            <a href="#tech" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">{t('header.tech')}</a>
            <div className="pt-4 mt-2 border-t border-slate-100">
              <a href="https://github.com" className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#005CC8] text-white rounded-xl text-base font-semibold">
                <Github className="h-5 w-5" /> {t('header.repo')}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
