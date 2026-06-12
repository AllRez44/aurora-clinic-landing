import { Search, Filter, Download } from 'lucide-react';

export function MockupPatients() {
  return (
    <div className="flex-1 flex flex-col bg-[#f8f9ff] overflow-hidden relative">
      <header className="h-[76px] px-8 flex items-center justify-between border-b border-[#e5eeff] bg-white sticky top-0 z-10 font-sans">
        <div>
          <h1 className="text-[20px] font-bold text-[#0b1c30]">Patient Management</h1>
          <p className="text-[13px] text-slate-500 font-medium">View and manage the clinic's complete records.</p>
        </div>
        <button className="bg-[#005CC8] text-white px-4 py-2 rounded-lg text-[13px] font-bold shadow-sm">New Patient</button>
      </header>

      <div className="flex-1 overflow-y-auto p-8 font-sans">
        
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
           <div className="flex-1 bg-white p-2 rounded-xl flex items-center gap-3 border border-[#e5eeff] shadow-xs">
              <div className="relative flex-1">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                 <input type="text" placeholder="Search by name, ID or insurance..." className="w-full pl-9 pr-4 py-2 bg-transparent text-[13px] focus:outline-none" />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#f8f9ff] text-[#424753] border border-[#e5eeff] rounded-lg text-[13px] font-medium">
                 <Filter className="h-4 w-4" /> Advanced Filters
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#f8f9ff] text-[#424753] border border-[#e5eeff] rounded-lg text-[13px] font-medium">
                 <Download className="h-4 w-4" /> Export
              </button>
           </div>
           
           <div className="w-full lg:w-72 bg-[#005CC8] text-white p-4 rounded-xl flex flex-col justify-center relative overflow-hidden">
             <span className="text-[10px] font-bold uppercase tracking-wider text-[#aec6ff]">Total Active</span>
             <span className="text-[32px] font-extrabold leading-none mt-1">1,284</span>
             <div className="absolute right-[-10px] bottom-[-20px] opacity-20">
                <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
             </div>
           </div>
        </div>

        <div className="bg-white rounded-xl shadow-xs border border-[#e5eeff] overflow-hidden">
           <table className="w-full text-left">
             <thead>
               <tr className="bg-[#f8f9ff] text-[#424753] text-[11px] font-bold uppercase tracking-wider border-b border-[#e5eeff]">
                 <th className="px-6 py-4">Patient</th>
                 <th className="px-6 py-4">ID Number</th>
                 <th className="px-6 py-4">Last Consultation</th>
                 <th className="px-6 py-4">Insurance</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-[#e5eeff]">
                <tr className="hover:bg-slate-50 transition-colors cursor-pointer">
                   <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                       <div className="h-9 w-9 rounded-full bg-[#eff4ff] text-[#005CC8] font-bold flex items-center justify-center text-[12px]">AB</div>
                       <div><p className="text-[14px] font-bold text-[#0b1c30]">Ana Beatriz Silva</p><p className="text-[11px] font-medium text-slate-500">ana.beatriz@email.com</p></div>
                     </div>
                   </td>
                   <td className="px-6 py-4 text-[13px] text-[#424753]">123.456.789-00</td>
                   <td className="px-6 py-4 text-[13px] text-[#424753]">May 12, 2024</td>
                   <td className="px-6 py-4"><span className="bg-[#eafbf0] text-[#006e2c] border border-[#bbf7d0] px-2.5 py-1 rounded-full text-[11px] font-bold">Unimed Gold</span></td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors cursor-pointer">
                   <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                       <div className="h-9 w-9 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center text-[12px]">CO</div>
                       <div><p className="text-[14px] font-bold text-[#0b1c30]">Carlos Oliveira</p><p className="text-[11px] font-medium text-slate-500">carlos.o@provider.com</p></div>
                     </div>
                   </td>
                   <td className="px-6 py-4 text-[13px] text-[#424753]">987.654.321-11</td>
                   <td className="px-6 py-4 text-[13px] text-[#424753]">May 08, 2024</td>
                   <td className="px-6 py-4"><span className="bg-[#f8f9ff] text-slate-600 border border-[#e5eeff] px-2.5 py-1 rounded-full text-[11px] font-bold">Private</span></td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors cursor-pointer">
                   <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                       <div className="h-9 w-9 rounded-full bg-[#eff4ff] text-[#005CC8] font-bold flex items-center justify-center text-[12px]">MF</div>
                       <div><p className="text-[14px] font-bold text-[#0b1c30]">Mariana Fernandes</p><p className="text-[11px] font-medium text-slate-500">mari.f@test.com</p></div>
                     </div>
                   </td>
                   <td className="px-6 py-4 text-[13px] text-[#424753]">456.123.789-22</td>
                   <td className="px-6 py-4 text-[13px] text-[#424753]">Apr 25, 2024</td>
                   <td className="px-6 py-4"><span className="bg-[#eafbf0] text-[#006e2c] border border-[#bbf7d0] px-2.5 py-1 rounded-full text-[11px] font-bold">Bradesco Saúde</span></td>
                </tr>
             </tbody>
           </table>
        </div>

      </div>
    </div>
  );
}
