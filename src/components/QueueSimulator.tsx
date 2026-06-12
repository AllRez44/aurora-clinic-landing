import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Play, RefreshCw, Cpu, Database, AlertTriangle, ShieldCheck, UserCheck, 
  HelpCircle, Sparkles, MessageCircle, FileText, CheckCircle2, ChevronRight, Terminal 
} from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  priority: 'Emergency' | 'Urgent' | 'Normal';
  specialty: string;
  time: string;
  status: 'Waiting' | 'In Triage' | 'Called';
  dbState?: string;
}

interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  level: 'info' | 'success' | 'warn' | 'db';
}

export function QueueSimulator() {
  const [concurrencyMode, setConcurrencyMode] = useState<'safe' | 'unsafe'>('safe');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [patients, setPatients] = useState<Patient[]>([
    { id: '#88219', name: 'Ricardo Soares', priority: 'Emergency', specialty: 'Cardiology', time: '09:12', status: 'Waiting' },
    { id: '#88342', name: 'Maria Lúcia Silva', priority: 'Urgent', specialty: 'General Practice', time: '09:30', status: 'Waiting' },
    { id: '#88102', name: 'João Santos', priority: 'Normal', specialty: 'Pediatrics', time: '09:45', status: 'Waiting' },
    { id: '#88099', name: 'Ana Fonseca', priority: 'Normal', specialty: 'Orthopedics', time: '09:50', status: 'Waiting' }
  ]);
  
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: '1', timestamp: '09:50:02', message: 'Sistema iniciado. WebSocket conectado à porta 3000.', level: 'success' },
    { id: '2', timestamp: '09:50:03', message: 'Fila carregada com 4 pacientes ativos.', level: 'info' }
  ]);

  const [activeDoctor, setActiveDoctor] = useState<string | null>(null);
  const [doubleCallAlert, setDoubleCallAlert] = useState<boolean>(false);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Periodic simulation
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // 30% chance of new patient arrivals, 35% chance of calling
      const rand = Math.random();
      if (rand < 0.25) {
        simulateNewArrival();
      } else if (rand < 0.55) {
        // Automatically call next if there are waiting patients
        const waiting = patients.filter(p => p.status === 'Waiting');
        if (waiting.length > 0) {
          handleCallNext('Dra. Mariana Costa');
        }
      }
    }, 5500);

    return () => clearInterval(interval);
  }, [isPlaying, patients, concurrencyMode]);

  const pushLog = (message: string, level: LogEntry['level'] = 'info') => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setLogs(prev => [
      ...prev,
      { id: Date.now().toString(), timestamp: timeStr, message, level }
    ].slice(-40)); // Keep last 40 logs
  };

  const simulateNewArrival = () => {
    const names = [
      'Fabiana Borges', 'Carlos Oliveira', 'Ana Beatriz Silva', 'Sérgio Vieira', 
      'Juliana Lopes', 'Marcos Vinícius', 'Marisete Cunha', 'Rodrigo Medeiros'
    ];
    const specialties = ['Cardiology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'Neurology', 'General Practice'];
    const priorities: Patient['priority'][] = ['Normal', 'Urgent', 'Emergency'];
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomSpecialty = specialties[Math.floor(Math.random() * specialties.length)];
    // Weighted priority selection (60% Normal, 30% Urgent, 10% Emergency)
    const prioRand = Math.random();
    const randomPriority = prioRand < 0.6 ? 'Normal' : prioRand < 0.9 ? 'Urgent' : 'Emergency';
    
    const newId = `#${Math.floor(10000 + Math.random() * 90000)}`;
    const now = new Date();
    const curTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newPatient: Patient = {
      id: newId,
      name: randomName,
      priority: randomPriority,
      specialty: randomSpecialty,
      time: curTime,
      status: 'Waiting'
    };

    setPatients(prev => [...prev, newPatient]);
    pushLog(`[API POST] Novo cadastro recebido na recepção: ${randomName} (${randomSpecialty})`, 'info');
    pushLog(`[WebSocket Sync] BROADCAST -> client_sync: Novo paciente ${newId} adicionado à fila`, 'success');
  };

  const handleCallNext = (doctorName: string) => {
    // Find next patient based on traditional priority hierarchy (Emergency -> Urgent -> Normal)
    const waitingPatients = [...patients].filter(p => p.status === 'Waiting');
    if (waitingPatients.length === 0) {
      pushLog(`[Triage API] ${doctorName} tentou chamar, mas a fila de espera está vazia.`, 'warn');
      return;
    }

    // Sort by priority first, then insertion time
    const priorityWeight = { Emergency: 3, Urgent: 2, Normal: 1 };
    waitingPatients.sort((a, b) => {
      if (priorityWeight[b.priority] !== priorityWeight[a.priority]) {
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      return a.time.localeCompare(b.time);
    });

    const targetPatient = waitingPatients[0];
    setActiveDoctor(doctorName);

    if (concurrencyMode === 'safe') {
      // Log SQL transaction showing Row Locking WITH FOR UPDATE SKIP LOCKED
      pushLog(`[DB Tx 1025] BEGIN TRANSACTION ISOLATION LEVEL READ COMMITTED;`, 'db');
      pushLog(`[DB Tx 1025] Querying next patient holding ROW LOCK...`, 'db');
      pushLog(`[DB Tx 1025] SELECT * FROM queue WHERE status = 'WAITING' ORDER BY priority DESC, id ASC LIMIT 1 FOR UPDATE SKIP LOCKED;`, 'db');
      
      // Update state
      setPatients(prev => prev.map(p => 
        p.id === targetPatient.id 
          ? { ...p, status: 'In Triage', dbState: 'LOCKED BY TX_1025' } 
          : p
      ));

      setTimeout(() => {
        pushLog(`[DB Tx 1025] Paciente selecionado com segurança: ${targetPatient.name} (${targetPatient.id})`, 'success');
        pushLog(`[DB Tx 1025] UPDATE queue SET status = 'IN_TRIAGE' WHERE id = '${targetPatient.id}'; COMMIT;`, 'db');
        pushLog(`[WebSocket Broadcast] Chamada ativa: ${targetPatient.name} dirigindo-se ao consultório do(a) ${doctorName}`, 'success');
        
        // Final transition to called or showing triage
        setPatients(prev => prev.filter(p => p.id !== targetPatient.id));
        setActiveDoctor(null);
      }, 1500);

    } else {
      // UNSAFE MODE SIMULATION
      // Simulate race condition where TWO triage endpoints fetch the exact same user because there's no row lock
      pushLog(`[DB Tx Unsafe] BEGIN;`, 'warn');
      pushLog(`[DB Tx Unsafe] Dr. André Pereira & ${doctorName} realizaram SELECT concorrente simultaneamente sem Lock!`, 'warn');
      pushLog(`[DB SELECT] Fila lida por ambos os processos paralelos e ambos retornaram id: ${targetPatient.id}`, 'warn');
      
      setPatients(prev => prev.map(p => 
        p.id === targetPatient.id 
          ? { ...p, status: 'In Triage', dbState: 'DOUBLE ASSIGNED! (Race Condition)' } 
          : p
      ));

      setDoubleCallAlert(true);
      pushLog(`[CRITICAL ERROR] CHAMADA DUPLICADA: ${targetPatient.name} foi chamado no Guichê André E também no Guichê ${doctorName}!`, 'warn');
      
      setTimeout(() => {
        setPatients(prev => prev.filter(p => p.id !== targetPatient.id));
        setActiveDoctor(null);
        setDoubleCallAlert(false);
      }, 3500);
    }
  };

  const handleReset = () => {
    setPatients([
      { id: '#88219', name: 'Ricardo Soares', priority: 'Emergency', specialty: 'Cardiology', time: '09:12', status: 'Waiting' },
      { id: '#88342', name: 'Maria Lúcia Silva', priority: 'Urgent', specialty: 'General Practice', time: '09:30', status: 'Waiting' },
      { id: '#88102', name: 'João Santos', priority: 'Normal', specialty: 'Pediatrics', time: '09:45', status: 'Waiting' },
      { id: '#88099', name: 'Ana Fonseca', priority: 'Normal', specialty: 'Orthopedics', time: '09:50', status: 'Waiting' }
    ]);
    setLogs([
      { id: Date.now().toString(), timestamp: '09:50:00', message: 'Simulação reiniciada com parâmetros padrões.', level: 'success' },
      { id: (Date.now() + 1).toString(), timestamp: '09:50:01', message: 'Fila limpa e resetada para 4 pacientes originais.', level: 'info' }
    ]);
    setDoubleCallAlert(false);
    setActiveDoctor(null);
    pushLog('[Setup] Estado restaurado.', 'success');
  };

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col lg:flex-row h-auto lg:h-[650px]" id="sandbox_interactive">
      
      {/* Side Control and Visual Simulator */}
      <div className="w-full lg:w-4/7 p-6 border-r border-slate-100 flex flex-col justify-between">
        <div>
          {/* Header Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isPlaying ? 'bg-soft-green' : 'bg-amber-500'} opacity-75`}></span>
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isPlaying ? 'bg-soft-green' : 'bg-amber-500'}`}></span>
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {isPlaying ? 'WebSocket Ativo' : 'Simulação Pausada'}
                </span>
              </div>
              <h4 className="text-lg font-bold text-slate-800">Simulador de Fila e Latência</h4>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${isPlaying ? 'bg-amber-50 text-amber-700 hover:bg-amber-100' : 'bg-soft-green-light text-soft-green hover:bg-emerald-100'}`}
              >
                {isPlaying ? <Terminal className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? 'Pausar Auto' : 'Auto Play'}
              </button>
              
              <button
                onClick={simulateNewArrival}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-md text-xs font-medium cursor-pointer transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Novo Paciente
              </button>

              <button
                onClick={handleReset}
                title="Reiniciar Simulação"
                className="p-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-md cursor-pointer transition-colors"
                id="reset_sim"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Mode Selector (Concorrência / Lock Switch) */}
          <div className="bg-slate-50 p-4 rounded-lg mb-6 border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                <Database className="h-3.5 w-3.5 text-medical-blue" />
                CONTROLE DE CONCORRÊNCIA POSTGRESQL:
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setConcurrencyMode('safe');
                  pushLog('[Config] Alterado para: Protegido com Row Locking (FOR UPDATE SKIP LOCKED)', 'success');
                }}
                className={`py-2 px-3 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${concurrencyMode === 'safe' ? 'bg-white border-medical-blue text-medical-blue shadow-xs' : 'bg-transparent border-slate-200 text-slate-500 hover:bg-slate-100'}`}
                id="safe_mode_btn"
              >
                <ShieldCheck className={`h-4 w-4 ${concurrencyMode === 'safe' ? 'text-medical-blue' : 'text-slate-400'}`} />
                Safe (Row Locking)
              </button>
              
              <button
                onClick={() => {
                  setConcurrencyMode('unsafe');
                  pushLog('[Config CRIT] Alterado para: Modo Desprotegido (Sem Locks). Risco de concorrência!', 'warn');
                }}
                className={`py-2 px-3 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${concurrencyMode === 'unsafe' ? 'bg-red-50 border-red-200 text-red-600 shadow-xs' : 'bg-transparent border-slate-200 text-slate-500 hover:bg-slate-100'}`}
                id="unsafe_mode_btn"
              >
                <AlertTriangle className={`h-4 w-4 ${concurrencyMode === 'unsafe' ? 'text-red-600' : 'text-slate-400'}`} />
                Unsafe (Simulate Race)
              </button>
            </div>

            <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
              {concurrencyMode === 'safe' 
                ? 'Em modo SEGURO, a query utiliza SELECT FOR UPDATE SKIP LOCKED garantindo que médicos em estações de triagem paralelas NUNCA chamem ou processem a mesma senha.'
                : 'Em modo INSEGURO, duas requisições paralelas lêem a base no mesmo microssegundo. Sem locks, ambas encontram o mesmo paciente, causando chamada em duplicidade clínica.'}
            </p>
          </div>

          {/* Simulated Active Queue in UI */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Fila de Triagem Ativa no Servidor</span>
              <span className="text-[11px] text-slate-400 font-mono">{patients.length} pacientes pendentes</span>
            </div>

            {/* Patients Waiting Cards Container */}
            <div className="space-y-2 min-h-[180px] max-h-[220px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {patients.map((p) => {
                  let badgeColor = 'bg-slate-100 text-slate-700';
                  if (p.priority === 'Emergency') badgeColor = 'bg-red-50 text-red-700 border border-red-100';
                  if (p.priority === 'Urgent') badgeColor = 'bg-amber-50 text-amber-700 border border-amber-100';
                  if (p.priority === 'Normal') badgeColor = 'bg-blue-50 text-medical-blue border border-blue-100';

                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className={`flex items-center justify-between p-3 rounded-lg border bg-white ${p.dbState ? 'ring-2 ring-red-400' : 'border-slate-100'} hover:border-slate-200 transition-all shadow-xs`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-xs text-slate-600">
                          {p.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-semibold text-slate-800">{p.name}</span>
                            <span className="text-[10px] font-mono text-slate-400">{p.id}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[11px] text-slate-500">{p.specialty}</span>
                            <span className="text-[10px] bg-slate-100 px-1 rounded text-slate-400">{p.time}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {p.dbState && (
                          <span className="text-[9px] font-semibold text-red-600 bg-red-50 px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse">
                            {p.dbState}
                          </span>
                        )}
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>
                          {p.priority === 'Emergency' ? '⚠️ Emergência' : p.priority === 'Urgent' ? '⚡ Urgente' : '✓ Normal'}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              
              {patients.length === 0 && (
                <div className="flex flex-col items-center justify-center py-10 text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                  <UserCheck className="h-8 w-8 text-slate-300 mb-2" />
                  <span className="text-xs font-medium">Todos os pacientes foram triados!</span>
                  <button 
                    onClick={simulateNewArrival}
                    className="text-xs text-medical-blue mt-2 underline font-medium hover:text-medical-dark cursor-pointer"
                  >
                    Registrar novo paciente
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Blocks representing Doctors calling */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="text-xs font-bold text-slate-600 mb-3 uppercase tracking-wider">Simular Ação do Corpo Clínico (Triagem)</div>
          <div className="grid grid-cols-2 gap-3">
            <button
              disabled={patients.length === 0 || activeDoctor !== null}
              onClick={() => handleCallNext('Dra. Mariana Costa')}
              className="py-2.5 px-4 bg-medical-blue text-white disabled:bg-slate-100 disabled:text-slate-400 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 shadow-xs hover:bg-medical-dark active:scale-[98%] transition-all cursor-pointer"
              id="call_doctor_mariana"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-soft-green animate-pulse"></div>
              Guichê Mariana Costa
            </button>
            
            <button
              disabled={patients.length === 0 || activeDoctor !== null}
              onClick={() => handleCallNext('Dr. André Pereira')}
              className="py-2.5 px-4 border border-slate-200 text-slate-700 disabled:bg-slate-100 disabled:text-slate-400 hover:bg-slate-50 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 active:scale-[98%] transition-all cursor-pointer"
              id="call_doctor_andre"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-soft-green animate-pulse"></div>
              Guichê André Pereira
            </button>
          </div>
        </div>
      </div>

      {/* Side Dynamic Terminal Log Console */}
      <div className="w-full lg:w-3/7 bg-slate-950 p-5 flex flex-col justify-between font-mono text-xs">
        <div>
          {/* Console Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="h-2 w-2 rounded-full bg-red-500"></span>
              <span className="h-2 w-2 rounded-full bg-yellow-500"></span>
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              <span className="text-[11px] text-slate-400 font-semibold ml-2">fastify-websocket-stream</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
              <span className="h-1.5 w-1.5 rounded-full bg-soft-green animate-pulse"></span>
              syslog-live
            </div>
          </div>

          {/* Console Body Logs */}
          <div 
            ref={logContainerRef}
            className="space-y-2 h-[420px] overflow-y-auto pr-1 text-[11px] leading-relaxed select-text"
          >
            {logs.map((log) => {
              let textClass = 'text-slate-400';
              let iconChar = '•';
              if (log.level === 'success') {
                textClass = 'text-emerald-400';
                iconChar = '✔';
              } else if (log.level === 'warn') {
                textClass = 'text-red-400 font-bold';
                iconChar = '⚠';
              } else if (log.level === 'db') {
                textClass = 'text-sky-300';
                iconChar = '⚡';
              }

              return (
                <div key={log.id} className="flex gap-2">
                  <span className="text-slate-600 shrink-0 select-none">{log.timestamp}</span>
                  <span className={`shrink-0 select-none opacity-80 ${log.level === 'warn' ? 'text-red-500' : 'text-slate-500'}`}>{iconChar}</span>
                  <p className={`${textClass} break-all font-mono`}>{log.message}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Console Foot Metrics */}
        <div className="border-t border-slate-900 pt-4 mt-4 flex items-center justify-between text-[10px] text-slate-400">
          <div className="flex gap-4">
            <div>
              <span className="text-slate-600 block">HTTP PORT</span>
              <strong className="text-white">3000 (Vite)</strong>
            </div>
            <div>
              <span className="text-slate-600 block">WS PORT</span>
              <strong className="text-white">3000 (Fastify API)</strong>
            </div>
            <div>
              <span className="text-slate-600 block">DB ENGINE</span>
              <strong className="text-white">PostgreSQL ACID</strong>
            </div>
          </div>

          <div className="text-right text-slate-600">
            press ctrl+c to interrupt
          </div>
        </div>

      </div>

      {/* Critical Race Condition Modal / Notice Overlay Banner */}
      {doubleCallAlert && (
        <div className="absolute inset-0 bg-red-950/70 backdrop-blur-xs flex items-center justify-center p-6 z-50 transition-all pointer-events-none">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-6 rounded-xl border border-red-200 shadow-xl max-w-sm pointer-events-auto"
          >
            <div className="flex items-center gap-2 text-red-600 mb-3">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h5 className="font-bold text-sm">Race Condition Concorrência Detetada!</h5>
            </div>
            <p className="text-slate-600 text-xs leading-relaxed mb-4">
              Sem a instrução SQL <code className="bg-slate-100 px-1 py-0.5 rounded text-red-600 font-mono text-[10px]">FOR UPDATE SKIP LOCKED</code>, ambas as estações realizaram a leitura do mesmo registro antes de atualizarem o estado. O paciente foi triplicado/duplicado nos painéis!
            </p>
            <div className="flex justify-end">
              <button 
                onClick={() => setDoubleCallAlert(false)}
                className="bg-red-600 text-white font-semibold text-xs px-3 py-1.5 rounded-md hover:bg-red-700 cursor-pointer"
              >
                Voltar e Corrigir
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
