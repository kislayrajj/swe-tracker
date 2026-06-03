import React, { useState } from 'react';
import { BookOpen, RotateCcw, AlertCircle, Trophy, Code, LayoutDashboard, MessageSquare, EyeOff, Clock } from 'lucide-react';

export default function GuideTab() {
  const [activeSection, setActiveSection] = useState('approach');

  const tabs = [
    { id: 'approach', label: 'How to Solve', icon: BookOpen },
    { id: 'memory', label: 'Memory System', icon: RotateCcw },
    { id: 'mistakes', label: 'Top Mistakes', icon: AlertCircle },
    { id: 'top1', label: 'Top 1% Secrets', icon: Trophy }
  ];

  return (
    <div className="max-w-4xl mx-auto pb-12 animate-in fade-in duration-300">
      <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeSection === tab.id 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        
        {/* HOW TO SOLVE SECTION */}
        {activeSection === 'approach' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-2 fade-in">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <div className="text-xl font-bold text-indigo-600">5 min</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Read Problem</div>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <div className="text-xl font-bold text-indigo-600">10 min</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Think out loud</div>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <div className="text-xl font-bold text-indigo-600">20 min</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Max before hint</div>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <div className="text-xl font-bold text-indigo-600">3 days</div>
                <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Re-solve blind</div>
              </div>
            </div>

            <div className="space-y-6">
              {[
                { title: "Understand before you code", desc: "Read slowly. Re-read. Ask yourself: what is input? what is output? what are constraints? Look at examples and trace through manually.", code: "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]\n→ Why? nums[0] + nums[1] = 2+7 = 9 ✓", color: "bg-indigo-100 text-indigo-700" },
                { title: "Name the pattern before coding", desc: "Ask: sorted? → binary search/two pointer. substring/subarray? → sliding window. duplicates? → hashing. Ask this every single time.", code: "\"This looks like... Two Pointers because array is sorted and I need a pair.\"", color: "bg-emerald-100 text-emerald-700" },
                { title: "Brute force first, always", desc: "Write the naive O(n²) solution first, even if ugly. It proves you understand the problem. Then optimize. Never skip this.", code: "Brute: nested loops → O(n²)\nBetter: use hashmap → O(n)\n→ Always narrate why you're optimizing", color: "bg-amber-100 text-amber-700" },
                { title: "Dry run your solution on paper", desc: "Before running code, trace through your algorithm manually with the given example. Catch bugs before they happen.", code: "i=0, j=n-1: nums[0]+nums[3] = 2+15 = 17 > target, j--\ni=0, j=1:   nums[0]+nums[1] = 2+7  = 9  = target ✓", color: "bg-rose-100 text-rose-700" },
                { title: "Analyze time & space complexity", desc: "After every solution, state the Big O. This is non-negotiable in FAANG interviews. Practice saying it out loud.", code: "Time:  O(n) — one pass through array\nSpace: O(n) — hashmap stores up to n elements", color: "bg-blue-100 text-blue-700" },
                { title: "The 20-minute rule — no exceptions", desc: "Stuck after 20 min? Look at the hint or solution. Watch NeetCode's video. Then close everything and rewrite it completely from memory.", color: "bg-lime-100 text-lime-700" }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 mt-1 ${step.color}`}>
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 mb-1">{step.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">{step.desc}</p>
                    {step.code && (
                      <pre className="text-[11px] font-mono bg-slate-900 text-slate-300 p-3 rounded-xl overflow-x-auto leading-relaxed border border-slate-700">
                        {step.code}
                      </pre>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MEMORY SYSTEM SECTION */}
        {activeSection === 'memory' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-2 fade-in">
            <p className="text-sm text-slate-600 leading-relaxed">The forgetting curve is real. Without a system, you forget 70% of what you learned within 24 hours. The Problem Tracker tab automates this for you based on this exact curve.</p>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-slate-200">
                    <th className="pb-3 font-semibold text-slate-500 uppercase text-xs tracking-wider">When solved</th>
                    <th className="pb-3 font-semibold text-slate-500 uppercase text-xs tracking-wider">Revisit schedule</th>
                    <th className="pb-3 font-semibold text-slate-500 uppercase text-xs tracking-wider">What to do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-4 font-medium">Initial solve</td>
                    <td className="py-4"><span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md text-xs font-bold">Day 1</span></td>
                    <td className="py-4 text-xs">Re-solve from scratch, no peeking</td>
                  </tr>
                  <tr>
                    <td className="py-4 font-medium">Stage 1 clear</td>
                    <td className="py-4"><span className="bg-amber-100 text-amber-700 px-2.5 py-1 rounded-md text-xs font-bold">Day 3</span></td>
                    <td className="py-4 text-xs">Check pattern recognition speed</td>
                  </tr>
                  <tr>
                    <td className="py-4 font-medium">Stage 2 clear</td>
                    <td className="py-4"><span className="bg-blue-100 text-blue-700 px-2.5 py-1 rounded-md text-xs font-bold">Day 7</span></td>
                    <td className="py-4 text-xs">Timed solve, under 20 min</td>
                  </tr>
                  <tr>
                    <td className="py-4 font-medium">Stage 3 clear</td>
                    <td className="py-4"><span className="bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-md text-xs font-bold">Day 14</span></td>
                    <td className="py-4 text-xs">Final deep review</td>
                  </tr>
                  <tr>
                    <td className="py-4 font-medium">Stage 4 clear</td>
                    <td className="py-4"><span className="bg-rose-100 text-rose-700 px-2.5 py-1 rounded-md text-xs font-bold">Monthly</span></td>
                    <td className="py-4 text-xs">Spot check — 5 min blind solve</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {[
                { title: "Feynman technique", desc: "Explain the solution in plain English as if teaching someone. If you can't explain it simply, you don't understand it yet.", icon: MessageSquare },
                { title: "Blind re-solve", desc: "Close the problem. Open a blank editor. Write the full solution from memory. Don't check until you're done.", icon: EyeOff },
                { title: "Think out loud always", desc: "Even when alone, narrate every step. Builds the habit for real interviews.", icon: BookOpen },
                { title: "Weekly review Sunday", desc: "Pick 5 random problems from your solved list. Solve them blind, timed.", icon: Clock }
              ].map((tip, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <tip.icon className="w-5 h-5 text-indigo-500 mb-2" />
                  <h5 className="text-sm font-bold text-slate-800 mb-1">{tip.title}</h5>
                  <p className="text-xs text-slate-600">{tip.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TOP MISTAKES SECTION */}
        {activeSection === 'mistakes' && (
          <div className="space-y-4 animate-in slide-in-from-bottom-2 fade-in">
            <p className="text-sm text-slate-600 leading-relaxed mb-6">These are the exact mistakes that keep people stuck at 100 problems forever. Recognizing them is half the fix.</p>
            
            {[
              { err: "Solving random problems with no pattern grouping", fix: "Finish one full pattern group before moving. Pattern recognition needs repetition density." },
              { err: "Suffering on a problem for 2+ hours without looking at the solution", fix: "20-minute rule. Looking at the solution and rewriting is more effective than endless struggling." },
              { err: "Counting 'solved' when you just understood the video", fix: "Close the video, open blank editor, write it from memory. That's what 'solved' means." },
              { err: "Never revisiting old problems", fix: "Use the spaced repetition tracker. 200 well-remembered problems beat 400 forgotten ones." },
              { err: "Skipping complexity analysis", fix: "State time + space complexity out loud after every single solution. Make it a ritual." },
              { err: "Going straight to code without thinking", fix: "Spend 5 min reading and tracing the example before touching the keyboard." },
              { err: "Only doing easy problems", fix: "After finishing 10 easies in a pattern, immediately start mediums. Discomfort = growth." }
            ].map((m, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row gap-3 sm:gap-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="shrink-0">
                  <span className="bg-rose-100 text-rose-700 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">Mistake</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-700 mb-1.5">{m.err}</p>
                  <p className="text-xs text-emerald-700 bg-emerald-50 inline-block px-2 py-1 rounded border border-emerald-100">
                    <span className="font-bold">Fix:</span> {m.fix}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TOP 1% SECRETS SECTION */}
        {activeSection === 'top1' && (
          <div className="space-y-4 animate-in slide-in-from-bottom-2 fade-in">
             <p className="text-sm text-slate-600 leading-relaxed mb-6">The difference between top 10% and top 1% is not how many problems you've done — it's these habits.</p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Mock interview weekly", desc: "Use Pramp.com. Being watched while coding is a completely different skill from solving alone.", icon: Code, color: "bg-fuchsia-100 text-fuchsia-600" },
                  { title: "Google-tag filtering", desc: "Once you hit 150 problems, filter LC by company = Google. Solve the top 50 mediums.", icon: LayoutDashboard, color: "bg-blue-100 text-blue-600" },
                  { title: "Study group", desc: "Find 1-2 people prepping for the same goal. Explain solutions to each other. Teaching is the deepest form of learning.", icon: MessageSquare, color: "bg-emerald-100 text-emerald-600" },
                  { title: "Template patterns", desc: "Write a template for sliding window, two pointer, BFS. When you see the pattern, fill the template. Speed doubles.", icon: BookOpen, color: "bg-amber-100 text-amber-600" },
                  { title: "Apply before ready", desc: "Apply at 80% prepared. Google's OA itself is practice. Apply to 5+ companies simultaneously.", icon: Trophy, color: "bg-indigo-100 text-indigo-600" },
                ].map((secret, idx) => (
                  <div key={idx} className="flex gap-4 p-5 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${secret.color}`}>
                      <secret.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 mb-1">{secret.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{secret.desc}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        )}

      </div>
    </div>
  );
}