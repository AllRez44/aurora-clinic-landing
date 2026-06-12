import { motion } from 'motion/react';
import { ArrowRight, Play, ShieldCheck, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Hero() {
  const { t } = useTranslation();
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-white">
      {/* Soft Background Gradients */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none">
        <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#005CC8] to-[#34A853] opacity-15 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Top Feature Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#eff4ff] border border-[#dce9ff] text-[#005CC8] rounded-full text-xs sm:text-sm font-semibold mb-8 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#005CC8] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#005CC8]"></span>
          </span>
          {t('hero.tag')}
        </motion.div>

        {/* Value Proposition */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-[4rem] font-extrabold text-[#0b1c30] tracking-tight leading-[1.1] max-w-4xl mx-auto"
        >
          {t('hero.title1')} <br className="hidden md:block"/>
          <span className="bg-gradient-to-r from-[#005CC8] to-[#00459a] bg-clip-text text-transparent">{t('hero.title2')}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-[#424753] leading-relaxed max-w-2xl mx-auto font-sans"
        >
          {t('hero.desc')}
        </motion.p>

        {/* Trust Indicators / Sub-features */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm font-medium text-slate-500"
        >
          <div className="flex items-center gap-2"><Activity className="h-4 w-4 text-[#34A853]" /> <span>{t('hero.latency')}</span></div>
          <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#005CC8]" /> <span>{t('hero.acid')}</span></div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#demo" 
            className="w-full sm:w-auto px-8 py-3.5 bg-[#005CC8] hover:bg-[#00459a] text-white rounded-xl text-[15px] font-semibold shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="h-4 w-4 fill-white" />
            {t('hero.explore')}
          </a>
          
          <a 
            href="#tech"
            className="w-full sm:w-auto px-8 py-3.5 bg-white border border-[#c2c6d5] text-[#0b1c30] hover:bg-slate-50 rounded-xl text-[15px] font-semibold shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {t('hero.details')}
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
