import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { auth, provider, db } from './firebase';
import { LayoutDashboard, ListTodo, BookOpen, Code, Menu, X, LogOut, ShieldAlert } from 'lucide-react';

import ScheduleTab from './components/ScheduleTab';
import ProblemsTab from './components/ProblemsTab';
import GuideTab from './components/GuideTab';

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('problems');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);

  // Authentication Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Fetch Firestore Data
  useEffect(() => {
    if (!user) return;
    
    // Note: We changed the path slightly to be cleaner for your personal database
    const progressRef = doc(db, 'users', user.uid, 'swe_tracker', 'progress');
    
    const unsubscribe = onSnapshot(progressRef, 
      (docSnap) => {
        if (docSnap.exists()) {
          setProgress(docSnap.data());
        }
        setLoading(false);
      },
      (error) => {
        console.error("Firestore error:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // Auth Functions
  const handleLogin = async () => {
    try { await signInWithPopup(auth, provider); } 
    catch (error) { console.error("Login failed:", error); }
  };
  
  const handleLogout = () => signOut(auth);

  // Database Write Functions
  const toggleProblem = async (problemId) => {
    if (!user) return;
    const currentData = progress[problemId];
    const isCurrentlySolved = currentData?.completed || false;
    const newValue = isCurrentlySolved 
      ? { completed: false, timestamp: null, reviewsDone: 0 }
      : { completed: true, timestamp: Date.now(), reviewsDone: 0 };

    setProgress({ ...progress, [problemId]: newValue }); // Optimistic
    try {
      await setDoc(doc(db, 'users', user.uid, 'swe_tracker', 'progress'), { [problemId]: newValue }, { merge: true });
    } catch (error) {
      console.error(error);
      setProgress(progress); // Revert on failure
    }
  };

  const markReviewed = async (problemId) => {
    if (!user) return;
    const currentData = progress[problemId];
    if (!currentData || !currentData.completed) return;

    const newValue = { ...currentData, timestamp: Date.now(), reviewsDone: (currentData.reviewsDone || 0) + 1 };
    setProgress({ ...progress, [problemId]: newValue });
    try {
      await setDoc(doc(db, 'users', user.uid, 'swe_tracker', 'progress'), { [problemId]: newValue }, { merge: true });
    } catch (error) { console.error(error); setProgress(progress); }
  };

  // Login Screen Component
  if (!user && !loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-slate-200">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Code className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">SWE Prep Tracker</h1>
          <p className="text-slate-500 mb-8 text-sm">Sign in to sync your Spaced Repetition progress securely across all devices.</p>
          <button onClick={handleLogin} className="w-full bg-slate-900 text-white font-semibold py-3 rounded-xl hover:bg-slate-800 transition-colors">
            Continue with Google
          </button>
        </div>
      </div>
    );
  }

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  const navItems = [
    { id: 'schedule', label: 'Dashboard & Plan', icon: LayoutDashboard },
    { id: 'problems', label: 'Problem Tracker', icon: ListTodo },
    { id: 'guide', label: 'Mastery Guide', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col md:flex-row font-sans text-slate-900">
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="flex items-center gap-2 text-indigo-600 font-bold">
          <Code className="w-6 h-6" />
          <span>SWE Prep</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <nav className={`${isMobileMenuOpen ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-64 bg-white border-r border-slate-200 fixed md:sticky top-[61px] md:top-0 h-[calc(100vh-61px)] md:h-screen z-40 shrink-0`}>
        <div className="p-6 hidden md:flex items-center gap-3 text-indigo-600 border-b border-slate-100">
          <div className="bg-indigo-50 p-2 rounded-xl"><Code className="w-6 h-6" /></div>
          <span className="font-extrabold text-lg tracking-tight">SWE Prep</span>
        </div>
        
        <div className="flex-grow py-6 px-4 space-y-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-semibold ${
                activeTab === item.id ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <item.icon className="w-5 h-5" /> {item.label}
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors">
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow p-4 md:p-8 lg:p-12 overflow-y-auto">
        <header className="max-w-4xl mx-auto mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            {activeTab === 'schedule' && "Dashboard & Plan"}
            {activeTab === 'problems' && "Problem Tracker"}
            {activeTab === 'guide' && "Mastery Guide"}
          </h1>
        </header>

        <div className="pb-20">
          {activeTab === 'schedule' && <ScheduleTab />}
          {activeTab === 'problems' && <ProblemsTab progress={progress} toggleProblem={toggleProblem} markReviewed={markReviewed} />}
          {activeTab === 'guide' && <GuideTab />}
        </div>
      </main>
    </div>
  );
}