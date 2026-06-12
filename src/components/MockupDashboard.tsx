import { Search, Bell, Users, CheckCircle2 } from 'lucide-react';

export function MockupDashboard() {
  return (
    <div className="flex-1 flex flex-col bg-[#f8f9ff] overflow-hidden relative">
      <header className="h-[76px] px-8 flex items-center justify-between border-b border-[#e5eeff] bg-white sticky top-0 z-10 font-sans">
        <div>
          <h1 className="text-[20px] font-bold text-[#0b1c30]">Dashboard Overview</h1>
          <p className="text-[13px] text-slate-500 font-medium">Real-time data for October 24, 2023</p>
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
            <span className="text-[12px] font-semibold text-[#424753]">Appointments Today</span>
            <div className="text-[32px] font-extrabold text-[#005CC8] mt-1 leading-none mb-2">142</div>
            <span className="text-[11px] font-bold text-[#34A853] flex items-center gap-1"><CheckCircle2 className="h-3 w-3" />12% more than yesterday</span>
          </div>
          <div className="bg-white p-5 rounded-xl border-t-[3px] border-t-amber-400 border border-[#e5eeff] shadow-xs">
            <span className="text-[12px] font-semibold text-[#424753]">Patients Waiting</span>
            <div className="text-[32px] font-extrabold text-[#0b1c30] mt-1 leading-none mb-2">18</div>
            <span className="text-[11px] font-bold text-amber-600 flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500"></span>Moderate queue</span>
          </div>
          <div className="bg-white p-5 rounded-xl border-t-[3px] border-t-[#34A853] border border-[#e5eeff] shadow-xs">
            <span className="text-[12px] font-semibold text-[#424753]">Avg. Wait Time</span>
            <div className="text-[32px] font-extrabold text-[#0b1c30] mt-1 leading-none mb-2">14<span className="text-xl">min</span></div>
            <span className="text-[11px] font-bold text-[#34A853] flex items-center gap-1"><CheckCircle2 className="h-3 w-3" />Within target (20m)</span>
          </div>
          <div className="bg-white p-5 rounded-xl border-t-[3px] border-t-slate-300 border border-[#e5eeff] shadow-xs">
            <span className="text-[12px] font-semibold text-[#424753]">Active Doctors</span>
            <div className="text-[32px] font-extrabold text-[#0b1c30] mt-1 leading-none mb-2">08</div>
            <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1">2 in surgery</span>
          </div>
        </div>

        <div className="flex gap-4">
           <div className="flex-[2] bg-white border border-[#e5eeff] rounded-xl p-5 shadow-xs flex flex-col items-center justify-center text-center">
             <div className="flex items-center justify-between w-full mb-10"><h3 className="font-bold text-[#0b1c30] text-[15px]">Hourly Appointment Volume</h3></div>
             {/* Chart Mock */}
             <div className="w-full flex items-end justify-between px-4 gap-2 h-40">
                {[40, 60, 80, 50, 20, 65, 90, 75, 45].map((h, i) => (
                  <div key={i} className="w-full bg-[#e5eeff] rounded-t-sm" style={{ height: `${h}%` }}></div>
                ))}
             </div>
             <div className="w-full flex justify-between px-4 mt-3 text-[10px] text-slate-400 font-bold uppercase">
               <span>08:00</span><span>10:00</span><span>12:00</span><span>14:00</span><span>16:00</span>
             </div>
           </div>
           
           <div className="flex-1 bg-white border border-[#e5eeff] rounded-xl p-5 shadow-xs flex flex-col">
             <div className="flex items-center justify-between w-full mb-4">
                 <h3 className="font-bold text-[#0b1c30] text-[15px]">Next Appointments</h3>
                 <span className="text-[12px] text-[#005CC8] font-bold cursor-pointer">View all</span>
             </div>
             <div className="space-y-4 flex-1">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="h-9 w-9 rounded-full bg-[#eff4ff] text-[#005CC8] font-bold flex items-center justify-center text-[12px]">RM</div>
                     <div><p className="text-[13px] font-bold text-[#0b1c30]">Ricardo Mendes</p><p className="text-[11px] font-medium text-slate-500">Cardiology</p></div>
                   </div>
                   <div className="text-right">
                     <p className="text-[12px] font-bold text-[#005CC8]">15:30</p>
                     <span className="text-[10px] bg-[#eafbf0] text-[#006e2c] px-1.5 py-0.5 rounded font-bold">At clinic</span>
                   </div>
                </div>
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="h-9 w-9 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center text-[12px]">AF</div>
                     <div><p className="text-[13px] font-bold text-[#0b1c30]">Ana Ferreira</p><p className="text-[11px] font-medium text-slate-500">Pediatrics</p></div>
                   </div>
                   <div className="text-right">
                     <p className="text-[12px] font-bold text-[#0b1c30]">15:45</p>
                     <span className="text-[10px] bg-[#e5eeff] text-[#005CC8] px-1.5 py-0.5 rounded font-bold">Scheduled</span>
                   </div>
                </div>
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="h-9 w-9 rounded-full bg-amber-50 text-amber-600 font-bold flex items-center justify-center text-[12px]">BS</div>
                     <div><p className="text-[13px] font-bold text-[#0b1c30]">Beatriz Santos</p><p className="text-[11px] font-medium text-slate-500">General Prac.</p></div>
                   </div>
                   <div className="text-right">
                     <p className="text-[12px] font-bold text-[#0b1c30]">16:00</p>
                     <span className="text-[10px] bg-[#e5eeff] text-[#005CC8] px-1.5 py-0.5 rounded font-bold">Scheduled</span>
                   </div>
                </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
