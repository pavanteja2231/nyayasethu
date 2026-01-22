
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import LawyerCarousel from './components/LawyerCarousel';
import LawyerMap from './components/LawyerMap';
import ClientDashboard from './components/ClientDashboard';
import LawyerDashboard from './components/LawyerDashboard';
import LawyerProfile from './components/LawyerProfile';
import LoginModal from './components/LoginModal';
import { UserRole, Language, Lawyer } from './types';
import { UI_STRINGS, MOCK_LAWYERS } from './constants';
// Added missing 'X' icon import to fix line 252 error
import { ShieldCheck, Bot, Scale, Search, ChevronRight, IndianRupee, HeartHandshake, Gavel, Key, MessageSquare, X } from 'lucide-react';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.GUEST);
  const [lang, setLang] = useState<Language>(Language.ENGLISH);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') as 'light' | 'dark' || 'light';
    }
    return 'light';
  });
  const [view, setView] = useState('landing');
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const [isFloatingChatOpen, setIsFloatingChatOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean>(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Dynamic language selection from constants
  const t = UI_STRINGS[lang as keyof typeof UI_STRINGS] || UI_STRINGS.EN;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Check for API key on mount
  useEffect(() => {
    const checkKey = async () => {
      if (typeof window.aistudio?.hasSelectedApiKey === 'function') {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      }
    };
    checkKey();
  }, []);

  useEffect(() => {
    if (role === UserRole.LAWYER) {
      setView('lawyer-dashboard');
    } else if (role === UserRole.CLIENT) {
      setView('client-dashboard');
    } else {
      setView('landing');
    }
  }, [role]);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingButton(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const handleSelectLawyer = (lawyer: Lawyer) => {
    setSelectedLawyer(lawyer);
    setView('lawyer-profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenKeySelector = async () => {
    if (typeof window.aistudio?.openSelectKey === 'function') {
      await window.aistudio.openSelectKey();
      setHasApiKey(true); // Assume success as per guidelines to avoid race condition
    }
  };

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setIsLoginOpen(false);
  };

  if (!hasApiKey && view !== 'landing' && role !== UserRole.GUEST) {
     return (
       <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
         <div className="max-w-md w-full bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-center space-y-6">
           <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto text-blue-600">
             <Key size={40} />
           </div>
           <h2 className="text-2xl font-black text-slate-900 dark:text-white">API Key Required</h2>
           <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
             To access premium NyayaSetu features like complex legal reasoning and visualizations, please select your Gemini API key from a paid GCP project.
           </p>
           <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl text-[10px] text-blue-700 dark:text-blue-300 font-bold leading-relaxed">
             Billing must be enabled. Visit <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline">ai.google.dev/gemini-api/docs/billing</a> for setup instructions.
           </div>
           <button 
             onClick={handleOpenKeySelector}
             className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 shadow-xl shadow-blue-500/20 transition-all"
           >
             Select Paid API Key
           </button>
         </div>
       </div>
     );
  }

  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-100 selection:text-blue-900 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar 
        role={role} 
        setRole={setRole} 
        lang={lang} 
        setLang={setLang} 
        theme={theme}
        toggleTheme={toggleTheme}
        onNavigate={(v) => { setView(v); setSelectedLawyer(null); }} 
        onOpenLogin={() => setIsLoginOpen(true)}
      />

      <main className="flex-1">
        {view === 'landing' && (
          <div className="space-y-0">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950 pt-16 pb-32 px-4 overflow-hidden relative border-b border-blue-800/20">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                <div className="lg:col-span-5 space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
                  <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-200 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-blue-400/30 backdrop-blur-md">
                    <Gavel size={14} /> National Legal Portal
                  </div>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight">
                    {t.heroTitle}
                  </h1>
                  <p className="text-xl text-blue-100/80 leading-relaxed max-w-xl">
                    {t.heroSub}
                  </p>
                  <div className="flex flex-wrap gap-6 pt-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <ShieldCheck className="text-emerald-400" /> 100% Verified
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <HeartHandshake className="text-pink-400" /> Secure Payments
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 animate-in fade-in slide-in-from-right-8 duration-700">
                   <Chatbot />
                </div>
              </div>

              <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-400/10 rounded-full -translate-y-1/2 translate-x-1/2 -z-0 blur-[120px]"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/10 rounded-full translate-y-1/2 -translate-x-1/2 -z-0 blur-[100px]"></div>
            </section>

            {/* Carousel Section */}
            <section id="lawyers" className="max-w-7xl mx-auto px-4 py-24 bg-white dark:bg-slate-950 rounded-[3rem] -mt-10 relative z-20 shadow-xl border border-slate-100 dark:border-slate-800">
               <div className="flex items-end justify-between mb-12">
                 <div className="space-y-2">
                   <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Featured Advocates</h2>
                   <p className="text-slate-500 dark:text-slate-400 text-lg">Top rated legal professionals for immediate consultation.</p>
                 </div>
                 <button className="hidden sm:flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:gap-3 transition-all px-6 py-3 rounded-2xl bg-blue-50 dark:bg-slate-900 border border-blue-100 dark:border-slate-800">
                   View All Experts <ChevronRight size={20} />
                 </button>
               </div>
               <LawyerCarousel onSelectLawyer={handleSelectLawyer} />
            </section>

            {/* Map Section */}
            <section id="nearby" className="py-24 bg-slate-100/50 dark:bg-slate-900/50 px-4 border-y border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto">
                <div className="mb-12 text-center space-y-4">
                  <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{t.nearbyTitle}</h2>
                  <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
                    Use our interactive map to find the nearest advocates practicing in your local courts.
                  </p>
                </div>
                <LawyerMap onSelectLawyer={handleSelectLawyer} />
              </div>
            </section>

            {/* Value Props */}
            <section className="bg-blue-950 dark:bg-black py-24 px-4 overflow-hidden relative">
              <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                   <div className="space-y-6">
                     <div className="w-16 h-16 bg-blue-600 rounded-[1.5rem] flex items-center justify-center text-white mb-6 shadow-xl shadow-blue-500/20">
                       <Scale size={32} />
                     </div>
                     <h3 className="text-2xl font-bold text-white tracking-tight">AI Legal Guidance</h3>
                     <p className="text-blue-200/70 leading-relaxed text-lg font-medium">Get instant clarity on your legal problem, including relevant acts and sections, before you hire anyone.</p>
                   </div>
                   <div className="space-y-6">
                     <div className="w-16 h-16 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-500/20">
                       <IndianRupee size={32} />
                     </div>
                     <h3 className="text-2xl font-bold text-white tracking-tight">Fixed Consult Fees</h3>
                     <p className="text-blue-200/70 leading-relaxed text-lg font-medium">Transparent pricing with no hidden surprises. Book verified experts for virtual sessions at fixed rates.</p>
                   </div>
                   <div className="space-y-6">
                     <div className="w-16 h-16 bg-emerald-600 rounded-[1.5rem] flex items-center justify-center text-white mb-6 shadow-xl shadow-emerald-500/20">
                       <ShieldCheck size={32} />
                     </div>
                     <h3 className="text-2xl font-bold text-white tracking-tight">Bar Verified</h3>
                     <p className="text-blue-200/70 leading-relaxed text-lg font-medium">We cross-verify every advocate with their Bar Council credentials to ensure you get genuine legal help.</p>
                   </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {view === 'client-dashboard' && <ClientDashboard />}
        {view === 'lawyer-dashboard' && <LawyerDashboard />}
        {view === 'lawyer-profile' && selectedLawyer && (
          <LawyerProfile 
            lawyer={selectedLawyer} 
            onBack={() => { setView('landing'); setSelectedLawyer(null); }} 
          />
        )}
      </main>

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={handleLogin} 
      />

      {/* Floating Chatbot - Refined Alignment and Re-creation of provided Robot Icon */}
      {showFloatingButton && (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-0">
           {isFloatingChatOpen && (
             <Chatbot isFloating onClose={() => setIsFloatingChatOpen(false)} />
           )}
           <div className="flex flex-col items-end w-full group">
             <button 
               onClick={() => setIsFloatingChatOpen(!isFloatingChatOpen)}
               className="relative transition-all duration-300"
               aria-label="Open Legal Assistant"
             >
               {/* Speech Bubble Container with Border precisely like the reference image */}
               <div className={`relative w-20 h-20 rounded-full border-[5px] transition-all duration-500 flex items-center justify-center overflow-hidden bg-white shadow-2xl ${
                 isFloatingChatOpen ? 'border-slate-800 rotate-90 scale-90' : 'border-blue-600 hover:scale-110 active:scale-95'
               }`}>
                 {isFloatingChatOpen ? (
                   <X size={32} className="text-slate-800" />
                 ) : (
                   <div className="relative flex flex-col items-center justify-center pt-1">
                      {/* The Robot Character Style - Head */}
                      <div className="relative w-[52px] h-[40px] bg-slate-100 rounded-[1.2rem] border-2 border-slate-300 flex flex-col items-center justify-center shadow-inner overflow-hidden">
                         {/* Headphones band */}
                         <div className="absolute top-0 w-full h-[3px] bg-slate-600"></div>
                         {/* Face Area (Black screen) */}
                         <div className="w-[42px] h-[24px] bg-slate-800 rounded-lg flex items-center justify-around px-2 pt-1 mt-1">
                            {/* Cyan Eyes - Smiling shapes like in reference */}
                            <div className="w-3 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.5)]"></div>
                            <div className="w-3 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.5)]"></div>
                         </div>
                         {/* Mouth (Small cyan smile line) */}
                         <div className="w-2.5 h-[3px] bg-cyan-400/60 rounded-full mt-1"></div>
                      </div>
                      {/* Body section */}
                      <div className="w-[36px] h-[18px] bg-slate-100 border-2 border-slate-300 border-t-0 rounded-b-2xl mt-[-2px]"></div>
                   </div>
                 )}
               </div>
               
               {/* Corrected Speech Bubble Tail position (bottom-left) */}
               {!isFloatingChatOpen && (
                 <div className="absolute bottom-1 left-[15px] w-6 h-6 bg-blue-600 rotate-[45deg] transform -z-10 translate-y-2 rounded-sm shadow-xl"></div>
               )}

               {/* Tooltip Label - Repositioned for group hover */}
               {!isFloatingChatOpen && (
                 <div className="absolute right-24 top-1/2 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl border border-blue-400/30">
                   Ask AI Assistant
                 </div>
               )}
             </button>
           </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-black border-t border-slate-800 py-24 px-4 text-white">
        <div className="max-w-7xl mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
             <div className="col-span-1 md:col-span-1 space-y-6">
               <div className="flex items-center gap-2">
                 <div className="bg-blue-600 p-2 rounded-xl">
                   <Scale className="text-white w-6 h-6" />
                 </div>
                 <span className="text-2xl font-black tracking-tighter uppercase">NyayaSetu</span>
               </div>
               <p className="text-slate-400 leading-relaxed font-medium">
                 Connecting every Indian citizen with the power of the law. Secure, verified, and accessible.
               </p>
             </div>
             <div>
               <h4 className="font-bold mb-8 uppercase tracking-widest text-xs text-blue-500">Platform</h4>
               <ul className="space-y-4 text-slate-400 font-medium">
                 <li><a href="#" className="hover:text-white transition-colors">Find a Lawyer</a></li>
                 <li><a href="#" className="hover:text-white transition-colors">How it Works</a></li>
                 <li><a href="#" className="hover:text-white transition-colors">Advocate Verification</a></li>
                 <li><a href="#" className="hover:text-white transition-colors">Legal AI Assistant</a></li>
               </ul>
             </div>
             <div>
               <h4 className="font-bold mb-8 uppercase tracking-widest text-xs text-blue-500">Practice Areas</h4>
               <ul className="space-y-4 text-slate-400 font-medium">
                 <li><a href="#" className="hover:text-white transition-colors">Civil Litigation</a></li>
                 <li><a href="#" className="hover:text-white transition-colors">Criminal Defense</a></li>
                 <li><a href="#" className="hover:text-white transition-colors">Family Law</a></li>
                 <li><a href="#" className="hover:text-white transition-colors">Intellectual Property</a></li>
               </ul>
             </div>
             <div>
               <h4 className="font-bold mb-8 uppercase tracking-widest text-xs text-blue-500">Support</h4>
               <ul className="space-y-4 text-slate-400 font-medium">
                 <li className="flex items-center gap-2 text-sm">support@nyayasetu.org</li>
                 <li className="flex items-center gap-2 text-sm">+91 1800-LAW-HELP</li>
                 <li className="flex items-center gap-2 text-sm">New Delhi, India</li>
               </ul>
             </div>
           </div>
           <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-500 uppercase tracking-[0.2em] font-bold">
              <p>© 2024 NyayaSetu Technologies. Bridging the gap.</p>
              <div className="flex gap-10">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Security</a>
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
