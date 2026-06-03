import React, { useState } from 'react';
import { SCHEDULE_DAYS, GOLDEN_RULES } from '../data';

export default function ScheduleTab() {
  const [selectedDay, setSelectedDay] = useState(0);
  const day = SCHEDULE_DAYS[selectedDay];

  return (
    <div className="max-w-4xl mx-auto pb-12 animate-in fade-in duration-300">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <span className="text-2xl font-bold text-slate-800">2.5 hrs</span>
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Daily average</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <span className="text-2xl font-bold text-slate-800">~15</span>
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Problems/week</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <span className="text-2xl font-bold text-slate-800">6 days</span>
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Study days</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
          <span className="text-2xl font-bold text-slate-800">1 day</span>
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider mt-1">Full rest</span>
        </div>
      </div>

      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Daily Schedule Breakdown</h3>
      
      <div className="grid grid-cols-7 gap-2 md:gap-4 mb-8">
        {SCHEDULE_DAYS.map((d, i) => (
          <button
            key={i}
            onClick={() => setSelectedDay(i)}
            className={`flex flex-col items-center justify-center py-3 rounded-xl border transition-all ${
              selectedDay === i 
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-slate-50'
            }`}
          >
            <span className="text-sm font-semibold">{d.short}</span>
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-12">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{day.name}</h2>
            <p className="text-sm text-slate-500 font-medium mt-1">{day.type}</p>
          </div>
          <div className="flex gap-2 flex-wrap justify-end max-w-[50%]">
            {day.blocks.map((b, idx) => (
              <span key={idx} className={`text-[10px] font-bold px-2.5 py-1 rounded-md ${b.color}`}>
                {b.label}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-slate-200 before:to-transparent">
          {day.timeline.map((item, idx) => (
            <div key={idx} className="relative flex items-start justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 overflow-hidden">
                <div className={`w-3 h-3 rounded-full ${item.dot}`}></div>
              </div>
              <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono font-medium text-slate-500">{item.time}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-800 mb-2">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">{item.desc}</p>
                <span className="inline-block text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-md uppercase tracking-wide">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Golden Rules</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {GOLDEN_RULES.map((rule, idx) => (
          <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow">
            <rule.icon className="w-6 h-6 text-indigo-500 mb-3" />
            <h4 className="text-sm font-bold text-slate-800 mb-2">{rule.title}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">{rule.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
