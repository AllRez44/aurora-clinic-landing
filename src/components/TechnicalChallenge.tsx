import { motion } from 'motion/react';
import { 
  AlertCircle, ShieldCheck, Database, ArrowRight, CornerRightDown, 
  Layers, Lock, Sliders, Activity, Users, Minimize2 
} from 'lucide-react';

export function TechnicalChallenge() {
  return (
    <section id="challenge" className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-medical-blue uppercase tracking-widest bg-medical-light px-3 py-1 rounded-full">
            Engenharia de Software de Alta Resiliência
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            O Desafio Técnico de Concorrência em Filas Médicas
          </h2>
          <p className="text-sm sm:text-base text-slate-500 mt-4 leading-relaxed font-sans">
            Quando múltiplos guichês de triagem clicam em "Chamar Próximo" no mesmo microssegundo, 
            como garantir que dois médicos não atendam simultaneamente o mesmo paciente?
          </p>
        </div>

        {/* Challenge Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-16">
          
          {/* Side A: The Problem (Sem concorrência controlada) */}
          <div className="bg-slate-50 rounded-xl border border-rose-100 p-6 sm:p-8 flex flex-col justify-between hover:shadow-xs transition-all">
            <div>
              <div className="flex items-center gap-2.5 text-rose-600 mb-4">
                <AlertCircle className="h-6 w-6 shrink-0" />
                <h3 className="font-bold text-lg text-slate-900">O Problema de Race Condition</h3>
              </div>
              
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-sans">
                Em arquiteturas REST tradicionais sem restrições de lock de dados, ocorre um atraso sutil 
                entre a leitura (SELECT) do primeiro paciente disponível e a atualização de seu estado para em triagem (UPDATE). 
                Se dois médicos solicitam o próximo paciente no exato mesmo momento, ambos recebem o identificador idêntico, 
                gerando estresse hospitalar e chamadas errôneas.
              </p>

              {/* Visually descriptive workflow steps */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 bg-white p-3.5 rounded-lg border border-slate-100">
                  <span className="h-5 w-5 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">1</span>
                  <div>
                    <strong className="text-xs text-slate-800 block font-sans">Leitura Concorrente Desprotegida</strong>
                    <span className="text-[11px] text-slate-500 block leading-relaxed mt-0.5">
                      Doutores A e B realizam <code className="bg-slate-100 text-rose-600 px-1 py-0.5 rounded font-mono text-[10px]">SELECT... WHERE status = 'WAITING' LIMIT 1</code>.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white p-3.5 rounded-lg border border-slate-100">
                  <span className="h-5 w-5 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">2</span>
                  <div>
                    <strong className="text-xs text-slate-800 block font-sans">Latência de Mutação no Banco (Overwriting)</strong>
                    <span className="text-[11px] text-slate-500 block leading-relaxed mt-0.5">
                      Ambas as operações retornam o paciente <strong className="font-semibold text-slate-800">#88219 (Ricardo Soares)</strong> porque o status ainda é 'WAITING' na memória.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white p-3.5 rounded-lg border border-slate-100 text-rose-600">
                  <span className="h-5 w-5 bg-rose-100 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">3</span>
                  <div>
                    <strong className="text-xs text-rose-700 block font-sans">Double Dispatch Concluido (Fila Quebrada)</strong>
                    <span className="text-[11px] text-rose-600/90 block leading-relaxed mt-0.5">
                      Duas estações procedem o UPDATE de forma isolada, mas o monitor WebSocket disparará o áudio e chamada duplicada.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-rose-100/50 flex items-center gap-2 text-[11px] text-rose-600 bg-rose-50/50 p-2.5 rounded font-medium">
              <span className="h-2 w-2 rounded-full bg-red-500 shrink-0"></span>
              Gargalo comum em sistemas clínicos sob carga de WebSockets simultâneos.
            </div>
          </div>

          {/* Side B: The Solution (Com concorrência controlada) */}
          <div className="bg-slate-50 rounded-xl border border-emerald-100 p-6 sm:p-8 flex flex-col justify-between hover:shadow-xs transition-all">
            <div>
              <div className="flex items-center gap-2.5 text-emerald-600 mb-4">
                <ShieldCheck className="h-6 w-6 shrink-0" />
                <h3 className="font-bold text-lg text-slate-900 font-sans">A Solução: PostgreSQL Row Locking</h3>
              </div>
              
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-sans">
                Garantimos a atomicidade através do bloqueio de linhas no nível do banco de dados (Row Level Locking). 
                Ao invés de ler de forma puramente síncrona/reativa, utilizamos a instrução do SQL Engine 
                <code className="bg-slate-100 text-emerald-600 px-1 py-0.5 rounded font-mono text-[10px] mx-1">FOR UPDATE SKIP LOCKED</code>. 
                Isso instrui o banco a reservar a linha selecionada para edição, impedindo e ignorando chamadas paralelas sob a mesma chave.
              </p>

              {/* Visually descriptive workflow steps */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 bg-white p-3.5 rounded-lg border border-slate-100">
                  <span className="h-5 w-5 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">1</span>
                  <div>
                    <strong className="text-xs text-slate-800 block font-sans">Início de Transação Isolada (Atomic Transaction)</strong>
                    <span className="text-[11px] text-slate-500 block leading-relaxed mt-0.5">
                      Abertura de transação explícita com isolamento padrão <code className="bg-slate-100 px-1 rounded font-mono text-[10px]">READ COMMITTED</code>.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white p-3.5 rounded-lg border border-slate-100">
                  <span className="h-5 w-5 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">2</span>
                  <div>
                    <strong className="text-xs text-slate-800 block font-sans">Lock de Linha com Skip Locked</strong>
                    <span className="text-[11px] text-slate-500 block leading-relaxed mt-0.5">
                      Processo A seleciona e bloqueia a linha. O Processo B executa a mesma query no exato instante, ignora a linha bloqueada e salta para o próximo paciente.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white p-3.5 rounded-lg border border-slate-100 text-emerald-600">
                  <span className="h-5 w-5 bg-emerald-100 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">3</span>
                  <div>
                    <strong className="text-xs text-emerald-700 block font-sans">Consistência Transacional Confirmada (ACID)</strong>
                    <span className="text-[11px] text-emerald-600/90 block leading-relaxed mt-0.5">
                      Processo A atualiza para 'IN_TRIAGE' e efetua o COMMIT. A integridade se mantém a zero latência extra, garantindo perfeita integridade clínica.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-emerald-100/50 flex items-center gap-2 text-[11px] text-emerald-600 bg-emerald-50/50 p-2.5 rounded font-medium">
              <span className="h-2 w-2 rounded-full bg-soft-green shrink-0 animate-pulse"></span>
              Algoritmo de altíssima concorrência perfeito para sistemas médicos modernos de larga escala.
            </div>
          </div>

        </div>

        {/* Live SQL Showcase Block */}
        <div className="bg-slate-900 rounded-xl p-6 sm:p-8 text-slate-300 font-mono shadow-md border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-medical-blue" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Instrução SQL Executada no Backend (Drizzle ORM / Raw)</span>
            </div>
            
            <span className="text-[10px] text-slate-500 bg-slate-950 px-2 py-1 rounded">PostgreSQL Dialect</span>
          </div>

          <pre className="text-xs sm:text-sm overflow-x-auto text-emerald-300 font-mono leading-relaxed p-4 bg-slate-950 rounded-lg">
{`-- SQL que garante despacho de filas sem duplicações clínicas de triagem
BEGIN;

SELECT id, name, priority 
FROM appointments_queue 
WHERE status = 'WAITING' 
ORDER BY priority DESC, created_at ASC 
LIMIT 1 
FOR UPDATE SKIP LOCKED;

-- Após retorno, o backend Fastify atualiza o status de forma isolada
UPDATE appointments_queue 
SET status = 'IN_TRIAGE', assigned_doctor_id = $1 
WHERE id = $2;

COMMIT;`}
          </pre>

          <p className="text-xs text-slate-400 mt-4 leading-relaxed font-sans">
            A cláusula <code className="bg-slate-950 font-mono text-[11px] text-blue-400 px-1.5 py-0.5 rounded">FOR UPDATE SKIP LOCKED</code> introduzida no PostgreSQL permite o desenvolvimento de filas de alta performance assíncronas nativas altamente resilientes, abolindo a necessidade de mecanismos externos complexos adicionais como Redis para Locks Simples efêmeros.
          </p>
        </div>

      </div>
    </section>
  );
}
