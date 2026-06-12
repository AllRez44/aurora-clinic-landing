import { motion } from 'motion/react';
import { ShieldCheck, Activity, Users, Database } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Features() {
  const { t } = useTranslation();
  const features = [
    {
      icon: <Activity className="h-6 w-6 text-[#005CC8]" />,
      title: t('features.f1Title'),
      description: t('features.f1Desc')
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-[#34A853]" />,
      title: t('features.f2Title'),
      description: t('features.f2Desc')
    },
    {
      icon: <Users className="h-6 w-6 text-purple-600" />,
      title: t('features.f3Title'),
      description: t('features.f3Desc')
    },
    {
      icon: <Database className="h-6 w-6 text-amber-600" />,
      title: t('features.f4Title'),
      description: t('features.f4Desc')
    }
  ];

  return (
    <section id="features" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[13px] font-bold text-[#005CC8] uppercase tracking-[0.15em] mb-3">{t('features.tag')}</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0b1c30] tracking-tight">{t('features.title')}</h3>
          <p className="mt-4 text-base text-[#424753] leading-relaxed">
            {t('features.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-[#f8f9ff] p-8 rounded-2xl border border-[#e5eeff] transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/5 group"
            >
              <div className="h-12 w-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feat.icon}
              </div>
              <h4 className="text-lg font-bold text-[#0b1c30] mb-3">{feat.title}</h4>
              <p className="text-[14px] text-[#424753] leading-relaxed">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
