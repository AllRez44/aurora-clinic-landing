import { motion } from 'motion/react';
import { 
  Zap, Database, Server, RefreshCw, BarChart2, CheckCircle2, Cpu, Cable 
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function BentoMetrics() {
  const { t } = useTranslation();
  return (
    <section id="metrics" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-soft-green uppercase tracking-widest bg-soft-green-light px-3 py-1 rounded-full">
            {t('metrics.tag')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            {t('metrics.title')}
          </h2>
          <p className="text-sm sm:text-base text-slate-500 mt-4 leading-relaxed font-sans">
            {t('metrics.desc')}
          </p>
        </div>

        {/* Bento Grid Layout Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          
          {/* Card 1: Latency (2 Cols layout) */}
          <div className="md:col-span-2 bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group overflow-hidden relative">
            {/* Ambient Background Graphic */}
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-medical-light rounded-full opacity-50 blur-xl group-hover:scale-110 transition-transform"></div>
            
            <div className="flex items-start justify-between relative z-10">
              <div>
                <span className="bg-medical-light text-medical-blue text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {t('metrics.m1Tag')}
                </span>
                <h3 className="font-extrabold text-xl text-slate-800 mt-2 font-sans">
                  {t('metrics.m1Title')}
                </h3>
                <p className="text-slate-500 text-xs mt-1.5 leading-relaxed max-w-md">
                  {t('metrics.m1Desc')}
                </p>
              </div>

              <div className="h-10 w-10 bg-linear-to-br from-medical-blue to-blue-600 rounded-lg flex items-center justify-center text-white shrink-0">
                <Zap className="h-5 w-5" />
              </div>
            </div>

            <div className="flex items-baseline gap-2 relative z-10 mt-4">
              <span className="text-4xl font-extrabold text-slate-900 font-mono">32ms</span>
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-0.5">
                <span className="h-2 w-2 rounded-full bg-soft-green inline-block animate-pulse"></span>
                {t('metrics.m1Stat')}
              </span>
            </div>
          </div>

          {/* Card 2: Row locking consistency (1 Col) */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group overflow-hidden relative">
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-emerald-50 rounded-full opacity-60 blur-xl"></div>
            
            <div className="flex items-start justify-between relative z-10">
              <div>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {t('metrics.m2Tag')}
                </span>
                <h3 className="font-extrabold text-base text-slate-800 mt-2 font-sans">
                  {t('metrics.m2Title')}
                </h3>
              </div>
              <div className="h-8 w-8 bg-emerald-50 text-emerald-700 rounded-lg flex items-center justify-center shrink-0">
                <Database className="h-4.5 w-4.5" />
              </div>
            </div>

            <p className="text-slate-500 text-xs leading-relaxed relative z-10 mt-1">
              {t('metrics.m2Desc')}
            </p>

            <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold relative z-10 mt-3">
              <CheckCircle2 className="h-4 w-4 text-soft-green shrink-0" />
              <span>{t('metrics.m2Stat')}</span>
            </div>
          </div>

          {/* Card 3: Isolated Environment Docker (1 Col) */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group overflow-hidden relative">
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-slate-100 rounded-full opacity-60 blur-xl"></div>
            
            <div className="flex items-start justify-between relative z-10">
              <div>
                <span className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {t('metrics.m3Tag')}
                </span>
                <h3 className="font-extrabold text-base text-slate-800 mt-2 font-sans">
                  {t('metrics.m3Title')}
                </h3>
              </div>
              <div className="h-8 w-8 bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center shrink-0">
                <Server className="h-4.5 w-4.5" />
              </div>
            </div>

            <p className="text-slate-500 text-xs leading-relaxed relative z-10 mt-1">
              {t('metrics.m3Desc')}
            </p>

            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 bg-slate-50 p-2 border border-slate-100 rounded relative z-10 mt-3">
              <code>docker compose up -d</code>
            </div>
          </div>

          {/* Card 4: WebSocket Connections & Concurrent load (2 Cols) */}
          <div className="md:col-span-2 bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group overflow-hidden relative">
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-soft-green-light rounded-full opacity-50 blur-xl group-hover:scale-110 transition-transform"></div>
            
            <div className="flex items-start justify-between relative z-10">
              <div>
                <span className="bg-soft-green-light text-soft-green text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {t('metrics.m4Tag')}
                </span>
                <h3 className="font-extrabold text-xl text-slate-800 mt-2 font-sans">
                  {t('metrics.m4Title')}
                </h3>
                <p className="text-slate-500 text-xs mt-1.5 leading-relaxed max-w-md">
                  {t('metrics.m4Desc')}
                </p>
              </div>

              <div className="h-10 w-10 bg-emerald-50 text-soft-green rounded-lg flex items-center justify-center shrink-0">
                <Cpu className="h-5 w-5" />
              </div>
            </div>

            <div className="flex items-baseline gap-3 relative z-10 mt-4">
              <span className="text-4xl font-extrabold text-slate-900 font-mono">10.000+</span>
              <span className="text-xs font-semibold text-slate-500">{t('metrics.m4Stat')}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
