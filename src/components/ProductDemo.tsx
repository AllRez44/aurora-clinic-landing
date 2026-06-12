import { useState } from 'react';
import { LayoutDashboard, Users, Hourglass } from 'lucide-react';
import { MockupDashboard } from './MockupDashboard';
import { MockupPatients } from './MockupPatients';
import { MockupWaitingQueue } from './MockupWaitingQueue';
import { useTranslation } from 'react-i18next';

export function ProductDemo() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <section id="demo" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-[13px] font-bold text-[#005CC8] uppercase tracking-[0.15em] mb-2">{t('productDemo.tag')}</h2>
          <h3 className="text-3xl font-extrabold text-[#0b1c30] tracking-tight">{t('productDemo.title')}</h3>
        </div>

        {/* Dashboard Mockup Envelope */}
        <div className="bg-white rounded-2xl md:rounded-[2rem] border border-[#e5eeff] shadow-2xl shadow-blue-900/10 overflow-hidden flex flex-col md:flex-row h-[750px] lg:h-[800px] w-full font-sans transition-all duration-300">
          
          {/* Main Sidebar */}
          <div className="hidden md:flex flex-col w-[260px] bg-[#f8f9ff] border-r border-[#e5eeff]">
            {/* Logo area */}
            <div className="p-6 flex items-center gap-3 border-b border-[#e5eeff]">
              <div className="h-8 w-8 bg-gradient-to-br from-[#005CC8] to-[#34A853] rounded-lg shadow-sm flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-white fill-none stroke-[2.5px]"><path d="M12 4v16M4 12h16"/></svg>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-[15px] text-[#0b1c30] leading-none">Aurora Clinic</span>
                <span className="text-[11px] text-slate-500 font-medium tracking-wide mt-0.5">Central Unit</span>
              </div>
            </div>

            {/* Menu Links */}
            <div className="flex-1 px-4 py-6 space-y-1">
              <button 
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] font-medium transition-all group ${activeTab === 'dashboard' ? 'bg-[#005CC8] text-white shadow-sm shadow-blue-900/20' : 'text-[#424753] hover:bg-white hover:shadow-sm'}`}
              >
                <LayoutDashboard className={`h-4.5 w-4.5 ${activeTab === 'dashboard' ? 'text-white' : 'text-slate-400 group-hover:text-[#005CC8]'}`} />
                {t('productDemo.dashboard')}
              </button>
              <button 
                onClick={() => setActiveTab('patients')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] font-medium transition-all group ${activeTab === 'patients' ? 'bg-[#005CC8] text-white shadow-sm shadow-blue-900/20' : 'text-[#424753] hover:bg-white hover:shadow-sm'}`}
              >
                <Users className={`h-4.5 w-4.5 ${activeTab === 'patients' ? 'text-white' : 'text-slate-400 group-hover:text-[#005CC8]'}`} />
                {t('productDemo.patients')}
              </button>
              <button 
                onClick={() => setActiveTab('queue')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] font-medium transition-all group ${activeTab === 'queue' ? 'bg-[#005CC8] text-white shadow-sm shadow-blue-900/20' : 'text-[#424753] hover:bg-white hover:shadow-sm'}`}
              >
                <Hourglass className={`h-4.5 w-4.5 ${activeTab === 'queue' ? 'text-white' : 'text-slate-400 group-hover:text-[#005CC8]'}`} />
                {t('productDemo.queue')}
              </button>
            </div>

            <div className="p-6 border-t border-[#e5eeff]">
               <button className="w-full py-2.5 bg-[#00459a] text-white rounded-lg text-[13px] font-bold shadow-sm flex items-center justify-center gap-2 hover:bg-[#00387d] transition-colors">
                 New Appointment
               </button>
            </div>
          </div>

          {/* Active Tab Content */}
          {activeTab === 'dashboard' && <MockupDashboard />}
          {activeTab === 'patients' && <MockupPatients />}
          {activeTab === 'queue' && <MockupWaitingQueue />}

        </div>

        {/* Mobile Tab Switcher */}
        <div className="md:hidden mt-6 flex justify-center gap-2">
           <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2 rounded-full text-[12px] font-bold ${activeTab === 'dashboard' ? 'bg-[#005CC8] text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>{t('productDemo.dashboard')}</button>
           <button onClick={() => setActiveTab('patients')} className={`px-4 py-2 rounded-full text-[12px] font-bold ${activeTab === 'patients' ? 'bg-[#005CC8] text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>{t('productDemo.patients')}</button>
           <button onClick={() => setActiveTab('queue')} className={`px-4 py-2 rounded-full text-[12px] font-bold ${activeTab === 'queue' ? 'bg-[#005CC8] text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>{t('productDemo.queue')}</button>
        </div>

      </div>
    </section>
  );
}
