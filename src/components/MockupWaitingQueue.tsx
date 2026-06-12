import { Users, Search, Bell, Filter, ArrowDownUp, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export function MockupWaitingQueue() {
  return (
    <div className="flex-1 flex flex-col bg-[#f8f9ff] overflow-hidden relative">
      <header className="h-[76px] px-8 flex items-center justify-between border-b border-[#e5eeff] bg-white sticky top-0 z-10 font-sans">
        <div className="flex items-center gap-4">
          <h1 className="text-[20px] font-bold text-[#0b1c30]">Waiting Queue</h1>
          <span className="bg-[#e5eeff] text-[#005CC8] px-3 py-1 rounded-full text-[12px] font-bold flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> 12 Patients</span>
        </div>
        <div className="flex items-center gap-5">
           <div className="relative hidden md:block">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
             <input type="text" placeholder="Search patient or record..." className="w-64 pl-9 pr-4 py-2 bg-[#f8f9ff] border border-[#e5eeff] rounded-lg text-[13px] focus:outline-none focus:border-[#005CC8] transition-all" />
           </div>
           <button className="relative p-2 text-slate-400 hover:text-[#0b1c30] transition-colors"><Bell className="h-5 w-5" /><span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border border-white"></span></button>
           <div className="h-8 w-8 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden"><img src="https://ui-avatars.com/api/?name=Admin+User&background=005CC8&color=fff" alt="User" /></div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8 font-sans">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl border-t-[3px] border-t-[#005CC8] border border-[#e5eeff] shadow-xs">
             <span className="text-[12px] font-semibold text-[#424753]">Waiting</span>
             <div className="text-[32px] font-extrabold text-[#005CC8] mt-1 leading-none">08</div>
          </div>
          <div className="bg-white p-5 rounded-xl border-t-[3px] border-t-amber-400 border border-[#e5eeff] shadow-xs">
             <span className="text-[12px] font-semibold text-[#424753]">In Triage</span>
             <div className="text-[32px] font-extrabold text-[#0b1c30] mt-1 leading-none">02</div>
          </div>
          <div className="bg-white p-5 rounded-xl border-t-[3px] border-t-[#34A853] border border-[#e5eeff] shadow-xs">
             <span className="text-[12px] font-semibold text-[#424753]">In Appointment</span>
             <div className="text-[32px] font-extrabold text-[#34A853] mt-1 leading-none">02</div>
          </div>
          <div className="bg-white p-5 rounded-xl border-t-[3px] border-t-red-400 border border-[#e5eeff] shadow-xs">
             <span className="text-[12px] font-semibold text-[#424753]">Avg. Time</span>
             <div className="text-[32px] font-extrabold text-red-500 mt-1 leading-none">18m</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-xs border border-[#e5eeff]">
          <div className="px-6 py-4 border-b border-[#e5eeff] flex items-center justify-between">
            <h3 className="font-bold text-[#0b1c30] text-[15px]">Active Queue</h3>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#e5eeff] rounded-md text-[13px] font-medium text-[#424753] hover:bg-slate-50"><Filter className="h-3.5 w-3.5" /> Filter</button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#e5eeff] rounded-md text-[13px] font-medium text-[#424753] hover:bg-slate-50"><ArrowDownUp className="h-3.5 w-3.5" /> Sort</button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#f8f9ff] text-[#424753] text-[11px] font-bold uppercase tracking-wider border-b border-[#e5eeff]">
                  <th className="px-6 py-3">Patient</th>
                  <th className="px-6 py-3 whitespace-nowrap">Arrival</th>
                  <th className="px-6 py-3">Specialty</th>
                  <th className="px-6 py-3">Priority</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5eeff]">
                <tr className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-red-50 text-red-600 font-bold flex items-center justify-center text-[12px]">RS</div>
                      <div>
                        <p className="text-[14px] font-bold text-[#0b1c30]">Ricardo Soares</p>
                        <p className="text-[11px] font-mono text-slate-400">ID: #88219</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#424753]">09:12</td>
                  <td className="px-6 py-4 text-[13px] text-[#424753]">Cardiology</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[11px] font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500"></span> Emergency
                    </span>
                  </td>
                  <td className="px-6 py-4"><span className="bg-[#f8f9ff] border border-[#e5eeff] px-2 py-0.5 rounded text-[11px] font-bold text-slate-500">Triage</span></td>
                  <td className="px-6 py-4 text-right">
                     <button className="bg-[#005CC8] hover:bg-[#00459a] text-white px-4 py-1.5 rounded text-[12px] font-bold shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">Call</button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-[#eff4ff] text-[#005CC8] font-bold flex items-center justify-center text-[12px]">ML</div>
                      <div>
                        <p className="text-[14px] font-bold text-[#0b1c30]">Maria Lúcia Silva</p>
                        <p className="text-[11px] font-mono text-slate-400">ID: #88342</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#424753]">09:30</td>
                  <td className="px-6 py-4 text-[13px] text-[#424753]">General Prac.</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[11px] font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span> Urgent
                    </span>
                  </td>
                  <td className="px-6 py-4"><span className="bg-[#f8f9ff] border border-[#e5eeff] px-2 py-0.5 rounded text-[11px] font-bold text-slate-500">Waiting</span></td>
                  <td className="px-6 py-4 text-right">
                     <button className="bg-[#005CC8] hover:bg-[#00459a] text-white px-4 py-1.5 rounded text-[12px] font-bold shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">Call</button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-[#eafbf0] text-[#006e2c] font-bold flex items-center justify-center text-[12px]">JS</div>
                      <div>
                        <p className="text-[14px] font-bold text-[#0b1c30]">João Santos</p>
                        <p className="text-[11px] font-mono text-slate-400">ID: #88102</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#424753]">09:45</td>
                  <td className="px-6 py-4 text-[13px] text-[#424753]">Pediatrics</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#eafbf0] text-[#006e2c] text-[11px] font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34A853]"></span> Normal
                    </span>
                  </td>
                  <td className="px-6 py-4"><span className="bg-[#f8f9ff] border border-[#e5eeff] px-2 py-0.5 rounded text-[11px] font-bold text-slate-500">Waiting</span></td>
                  <td className="px-6 py-4 text-right">
                     <button className="bg-[#005CC8] hover:bg-[#00459a] text-white px-4 py-1.5 rounded text-[12px] font-bold shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">Call</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-[#e5eeff] flex items-center justify-between bg-white rounded-b-xl">
            <span className="text-[12px] text-slate-500">Showing 3 of 12 patients</span>
            <div className="flex gap-1">
              <button className="p-1 border border-slate-200 rounded text-slate-400 disabled:opacity-50"><ChevronLeft className="h-4 w-4"/></button>
              <button className="p-1 border border-slate-200 rounded text-slate-600 hover:bg-slate-50"><ChevronRight className="h-4 w-4"/></button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-6">
          <div className="flex-1 bg-white p-6 rounded-xl border border-[#e5eeff] shadow-xs">
            <h4 className="text-[14px] font-bold text-[#005CC8] mb-2">Flow Report</h4>
            <p className="text-[13px] text-[#424753]">Patient volume is 15% above average. Recommended to open a new triage room.</p>
            <button className="mt-4 bg-[#005CC8] text-white px-4 py-2 rounded-lg text-[13px] font-bold shadow-sm">Optimize Schedule</button>
          </div>
          <div className="w-full sm:w-64 bg-white p-6 rounded-xl border border-[#e5eeff] shadow-xs flex flex-col items-center text-center">
            <div className="h-12 w-12 bg-[#eafbf0] text-[#34A853] rounded-full flex items-center justify-center mb-3"><CheckCircle2 className="h-6 w-6" /></div>
            <h4 className="text-[14px] font-bold text-[#0b1c30]">System Status</h4>
            <p className="text-[12px] text-[#424753] mt-1 mb-3">Real-time sync active.</p>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#006e2c]"><span className="h-2 w-2 bg-[#34A853] rounded-full animate-pulse"></span> Online</div>
          </div>
        </div>

      </div>
    </div>
  );
}
