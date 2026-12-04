import React from 'react';
import { BarChart3, Mic, Code2, Terminal, ShieldCheck, Database } from 'lucide-react';

export default function ProjectPreview({ type }) {
  if (type === 'expense-tracker') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#0b1220] via-[#0f172a] to-[#08101c] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-cyan-400 font-semibold">
            <BarChart3 className="w-3.5 h-3.5" /> Expense Analytics UI
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" /> JWT Auth
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-1">
          <div className="p-2 rounded-xl bg-slate-900/90 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400">Income</div>
            <div className="text-xs font-bold text-emerald-400 mt-0.5">Tracked</div>
          </div>
          <div className="p-2 rounded-xl bg-slate-900/90 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400">Expenses</div>
            <div className="text-xs font-bold text-cyan-400 mt-0.5">Categorized</div>
          </div>
          <div className="p-2 rounded-xl bg-slate-900/90 border border-slate-800">
            <div className="text-[10px] font-mono text-slate-400">Storage</div>
            <div className="text-xs font-bold text-blue-400 mt-0.5">MySQL JPA</div>
          </div>
        </div>

        <div className="flex items-end gap-2 h-14 px-2 pt-2 rounded-xl bg-slate-950/70 border border-slate-800/80">
          {[42, 68, 54, 85, 60, 74, 48].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-600/80 to-sky-400/90"
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'jarvis-ai') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#0b1020] via-[#111827] to-[#070b14] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-indigo-400 font-semibold">
            <Mic className="w-3.5 h-3.5" /> Jarvis Voice &amp; Text
          </span>
          <span className="text-cyan-400">Flask-SocketIO</span>
        </div>

        <div className="flex items-center justify-center my-1">
          <div className="relative w-20 h-20 rounded-full border border-cyan-400/40 bg-cyan-500/5 flex items-center justify-center">
            <div className="w-13 h-13 rounded-full border border-indigo-400/50 bg-indigo-500/10 flex items-center justify-center">
              <Mic className="w-5 h-5 text-cyan-300" />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-2 font-mono text-[11px] space-y-0.5">
          <div className="text-cyan-400">Browser UI &lt;-&gt; WebSocket &lt;-&gt; Flask</div>
          <div className="text-slate-400 truncate">Gemini API • SpeechRecognition • Hinglish</div>
        </div>
      </div>
    );
  }

  if (type === 'portfolio') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#070b12] via-[#0d1522] to-[#07090e] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-sky-400 font-semibold">
            <Code2 className="w-3.5 h-3.5" /> Developer Portfolio
          </span>
          <span>React + Vite</span>
        </div>

        <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-2 my-1">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="text-[10px] font-mono text-slate-500 ml-1">aman-pujara-portfolio</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-2/3 rounded bg-gradient-to-r from-cyan-400/70 to-indigo-500/70" />
            <div className="h-2 w-full rounded bg-slate-800" />
            <div className="h-2 w-5/6 rounded bg-slate-800" />
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>Tailwind CSS</span>
          <span>Neumorphism UI</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#091118] via-[#0f172a] to-[#080d14] p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
          <Terminal className="w-3.5 h-3.5" /> Java DSA &amp; SQL
        </span>
        <span className="inline-flex items-center gap-1 text-cyan-400">
          <Database className="w-3.5 h-3.5" /> MySQL + JDBC
        </span>
      </div>

      <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 font-mono text-[11px] space-y-1 my-1">
        <div className="text-emerald-400">// Core Java &amp; Problem Solving</div>
        <div className="text-slate-300">Arrays • Strings • Recursion • Sorting</div>
        <div className="text-cyan-400 pt-1">-- Relational SQL &amp; JDBC</div>
        <div className="text-slate-300">SELECT * FROM student_results;</div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
        <span>OOP &amp; Data Structures</span>
        <span>CRUD Operations</span>
      </div>
    </div>
  );
}
