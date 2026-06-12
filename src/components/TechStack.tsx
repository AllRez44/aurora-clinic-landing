import { Globe, Database, Server, Component } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function TechStack() {
  const { t } = useTranslation();
  const stack = [
    {
      icon: <Component className="h-8 w-8 text-[#005CC8]" />,
      name: "React + Tailwind CSS",
      category: t('techStack.react'),
      description: t('techStack.reactDesc')
    },
    {
      icon: <Globe className="h-8 w-8 text-[#34A853]" />,
      name: "Socket.io",
      category: t('techStack.socket'),
      description: t('techStack.socketDesc')
    },
    {
      icon: <Server className="h-8 w-8 text-amber-500" />,
      name: "Fastify / Node.js",
      category: t('techStack.fastify'),
      description: t('techStack.fastifyDesc')
    },
    {
      icon: <Database className="h-8 w-8 text-purple-600" />,
      name: "PostgreSQL (ACID)",
      category: t('techStack.postgres'),
      description: t('techStack.postgresDesc')
    }
  ];

  return (
    <section id="tech" className="py-24 bg-[#0b1c30] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-[13px] font-bold text-[#aec6ff] uppercase tracking-[0.15em] mb-3">{t('techStack.tag')}</h2>
          <h3 className="text-3xl font-extrabold tracking-tight">{t('techStack.title')}</h3>
          <p className="mt-4 text-[15px] text-[#c2c6d5] leading-relaxed">
            {t('techStack.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stack.map((item, idx) => (
             <div key={idx} className="bg-[#213145] p-6 rounded-2xl border border-slate-700/50 hover:bg-[#2a3c53] transition-colors">
               <div className="mb-5">{item.icon}</div>
               <h4 className="text-sm font-bold text-[#aec6ff] uppercase tracking-wider mb-1">{item.category}</h4>
               <h5 className="text-[18px] font-extrabold text-white mb-3">{item.name}</h5>
               <p className="text-[14px] text-[#c2c6d5] leading-relaxed">
                 {item.description}
               </p>
             </div>
          ))}
        </div>

      </div>
    </section>
  );
}
