import { Github, Linkedin, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white py-10 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-3">
           <div className="h-6 w-6 bg-gradient-to-br from-[#005CC8] to-[#34A853] rounded flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="h-3 w-3 stroke-white fill-none stroke-[3px]"><path d="M12 4v16M4 12h16"/></svg>
           </div>
           <span className="font-extrabold text-[15px] text-[#0b1c30]">Aurora Clinic</span>
        </div>

        <p className="text-[13px] text-slate-500 font-medium text-center flex items-center gap-1.5 flex-wrap justify-center">
          {t('footer.credit')} <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" /> por Allan Resende © {currentYear}
        </p>

        <div className="flex items-center gap-4">
          <a href="https://github.com/allrez44" className="text-slate-400 hover:text-[#005CC8] transition-colors"><Github className="h-5 w-5" /></a>
          <a href="https://linkedin.com/in/allan-resende-997757118" className="text-slate-400 hover:text-[#005CC8] transition-colors"><Linkedin className="h-5 w-5" /></a>
        </div>
        
      </div>
    </footer>
  );
}
