import React, { useState } from 'react';
import { BookOpen, RotateCcw, AlertCircle, Trophy, Code, LayoutDashboard, MessageSquare } from 'lucide-react';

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
        {activeSection === 'approach' && (
          <div className="space-y-8">
            <div className="space-y-6">
              {[
                { title: "Understand before you code", desc: "Read slowly. Re-read. Ask yourself: what is input? what is output?", color: "bg-indigo-100 text-indigo-700" },
                { title: "Name the pattern before coding", desc: "Ask: sorted? → binary search/two pointer. substring/subarray? → sliding window.", color: "bg-emerald-100 text-emerald-700" },
                { title: "Brute force first, always", desc: "Write the naive O(n²) solution first, even if ugly. It proves you understand the problem. Then optimize.", color: "bg-amber-100 text-amber-700" },
                { title: "Analyze time & space complexity", desc: "After every solution, state the Big O. This is non-negotiable in FAANG interviews.", color: "bg-blue-100 text-blue-700" }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 mt-1 ${step.color}`}>
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 mb-1">{step.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Additional guide content goes here... Add logic for other sections based on the earlier monolithic file */}
        {activeSection !== 'approach' && (
           <p className="text-sm text-slate-500">Select another tab to see its contents.</p>
        )}
      </div>
    </div>
  );
}
