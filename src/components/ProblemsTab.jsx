import React, { useState, useMemo } from 'react';
import { BookOpen, ChevronDown, ChevronUp, CheckCircle2, Circle, ExternalLink, CalendarCheck, Check } from 'lucide-react';
import { PATTERNS, REVIEW_INTERVALS, MS_PER_DAY } from '../data';

const DiffBadge = ({ diff }) => {
  const styles = { easy: "bg-emerald-100 text-emerald-700", medium: "bg-amber-100 text-amber-700", hard: "bg-rose-100 text-rose-700" };
  return <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${styles[diff]}`}>{diff}</span>;
};

const getSafeUrl = (url) => {
  if (!url) return '#';
  // Strip out stray brackets [] or ()
  let cleanUrl = url.replace(/[\[\]()]/g, ''); 
  // Fix the missing slash issue
  cleanUrl = cleanUrl.replace(/^(https?):\/+/, '$1://');
  // If it STILL doesn't start with http, force it
  if (!cleanUrl.startsWith('http')) {
    cleanUrl = 'https://' + cleanUrl;
  }
  return cleanUrl;
};

export default function ProblemsTab({ progress, toggleProblem, markReviewed }) {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const totalProblems = useMemo(() => PATTERNS.reduce((acc, p) => acc + p.problems.length, 0), []);
  const solvedCount = useMemo(() => Object.values(progress).filter(p => p.completed).length, [progress]);
  const progressPercent = Math.round((solvedCount / totalProblems) * 100) || 0;

  const problemsDueForReview = useMemo(() => {
    const due = [];
    const now = Date.now();
    PATTERNS.forEach(pattern => {
      pattern.problems.forEach(prob => {
        const data = progress[prob.id];
        if (data && data.completed) {
          const reviewsDone = data.reviewsDone || 0;
          if (reviewsDone < REVIEW_INTERVALS.length) {
            const daysElapsed = (now - data.timestamp) / MS_PER_DAY;
            if (daysElapsed >= REVIEW_INTERVALS[reviewsDone]) {
              due.push({ ...prob, patternName: pattern.title, stage: reviewsDone + 1, daysSince: Math.floor(daysElapsed) });
            }
          }
        }
      });
    });
    return due;
  }, [progress]);

  return (
    <div className="max-w-4xl mx-auto pb-12 animate-in fade-in duration-300">
      
      {/* Global Progress */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8 flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex-shrink-0">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Progress</p>
          <p className="text-3xl font-bold text-slate-800">{solvedCount} <span className="text-lg text-slate-400 font-medium">/ {totalProblems}</span></p>
        </div>
        <div className="flex-grow">
          <div className="flex justify-between text-xs font-medium text-slate-500 mb-2">
            <span>Overall Completion</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 rounded-full transition-all duration-500 ease-out" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>

      {/* Due For Review */}
      {problemsDueForReview.length > 0 && (
        <div className="mb-8 bg-amber-50 border-2 border-amber-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4 text-amber-800">
            <CalendarCheck className="w-6 h-6" />
            <h2 className="text-xl font-bold">Due for Review Today</h2>
          </div>
          <div className="space-y-3">
            {problemsDueForReview.map(prob => (
              <div key={prob.id} className="bg-white border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] uppercase font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded">Stage {prob.stage} Review</span>
                    <span className="text-xs font-medium text-slate-500">Solved {prob.daysSince} days ago</span>
                  </div>
                  <h3 className="font-semibold text-slate-800">{prob.name}</h3>
                  <p className="text-xs text-slate-500">{prob.patternName}</p>
                </div>
                <div className="flex items-center gap-3">
                  <a 
                    href={getSafeUrl(prob.url)} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button onClick={() => markReviewed(prob.id)} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors">
                    <Check className="w-4 h-4" /> Mark Reviewed
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Problem Library */}
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 mt-8">Problem Library</h3>
      <div className="space-y-4">
        {PATTERNS.map((pattern) => {
          const solvedInPattern = pattern.problems.filter(p => progress[p.id]?.completed).length;
          const isExpanded = expanded[pattern.id];

          return (
            <div key={pattern.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-200 hover:border-indigo-200">
              <button onClick={() => toggleExpand(pattern.id)} className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4 text-left">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${pattern.color}`}>
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-800">{pattern.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{pattern.hint}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-xs font-medium text-slate-500">{solvedInPattern}/{pattern.problems.length}</span>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-slate-100 px-6 py-2 bg-slate-50/50">
                  {pattern.problems.map((problem) => {
                    const data = progress[problem.id];
                    const isSolved = data?.completed;
                    
                    return (
                      <div key={problem.id} className="group flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b last:border-b-0 border-slate-100 gap-3">
                        <button onClick={() => toggleProblem(problem.id)} className="flex items-center gap-3 flex-grow text-left focus:outline-none">
                          {isSolved ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> : <Circle className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 shrink-0 transition-colors" />}
                          <div className="flex flex-col">
                            <span className={`text-sm transition-all duration-200 ${isSolved ? 'text-slate-400 line-through' : 'text-slate-700 font-medium group-hover:text-indigo-600'}`}>{problem.name}</span>
                            {isSolved && data.reviewsDone > 0 && <span className="text-[10px] text-emerald-600 font-medium mt-0.5">Reviewed {data.reviewsDone}x</span>}
                          </div>
                        </button>
                        <div className="flex items-center gap-3 pl-8 sm:pl-0">
                          <DiffBadge diff={problem.diff} />
                          <a 
                            href={getSafeUrl(problem.url)} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-indigo-600 transition-colors bg-white border border-slate-200 px-2.5 py-1.5 rounded-lg hover:shadow-sm"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Solve
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}