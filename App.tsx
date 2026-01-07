
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import StatsOverview from './components/StatsOverview';
import AnalysisView from './components/AnalysisView';
import GrammarBasics from './components/GrammarBasics';
import GrammarLegend from './components/GrammarLegend';
import WelcomeBanner from './components/WelcomeBanner';
import AssignmentBanner from './components/AssignmentBanner';
import MyProgress from './components/MyProgress';
import BaqarahTask from './components/BaqarahTask';
import SarfNahwTask from './components/SarfNahwTask';
import VisualLab from './components/VisualLab';
import DeploymentGuide from './components/DeploymentGuide';
import ContextualCommentary from './components/ContextualCommentary';
import { analyzeVerseGrammar } from './services/geminiService';
import { VerseAnalysis } from './types';
import { Sparkles, X, MessageCircle, Loader2, FileText, Printer, CheckCircle2, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('2:1');
  const [analysis, setAnalysis] = useState<VerseAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  
  const [allFoundNouns, setAllFoundNouns] = useState<{arabic: string, verse: string}[]>([]);
  const [sarfNahwFound, setSarfNahwFound] = useState<{arabic: string, verse: string, type: string}[]>([]);
  const [personalNotes, setPersonalNotes] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState('Not Submitted');
  const [preservedLibrary, setPreservedLibrary] = useState<any[]>([]);
  
  const [showShareModal, setShowShareModal] = useState(false);
  const [activeNav, setActiveNav] = useState('overview');
  const [activeTask, setActiveTask] = useState<string | null>(null);
  const [discoveredNouns, setDiscoveredNouns] = useState<string[]>([]);

  useEffect(() => {
    const n = localStorage.getItem('q_n_v21');
    const s = localStorage.getItem('q_s_v21');
    const m = localStorage.getItem('q_m_v21');
    const l = localStorage.getItem('q_l_v21');
    if (n) setAllFoundNouns(JSON.parse(n));
    if (s) setSarfNahwFound(JSON.parse(s));
    if (m) setPersonalNotes(m);
    if (l) setPreservedLibrary(JSON.parse(l));
  }, []);

  useEffect(() => {
    localStorage.setItem('q_n_v21', JSON.stringify(allFoundNouns));
    localStorage.setItem('q_s_v21', JSON.stringify(sarfNahwFound));
    localStorage.setItem('q_m_v21', personalNotes);
    localStorage.setItem('q_l_v21', JSON.stringify(preservedLibrary));
  }, [allFoundNouns, sarfNahwFound, personalNotes, preservedLibrary]);

  const handleSaveToLibrary = (entry: any) => {
    setPreservedLibrary(prev => [entry, ...prev]);
  };

  const handleWhatsAppNotify = () => {
    const text = `Assalamu Alaikum Instructor Barkat, this is Malik Maryum (0202).\n\nI have completed my Quranic Grammar Assignment. I am attaching the PDF report to this message for your review.\n\nJazakAllah.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    setSubmissionStatus('Submitted');
  };

  const handlePrint = () => {
    window.print();
    setSubmissionStatus('Submitted');
  };

  const handleSearch = async (query?: string) => {
    const target = query || searchQuery;
    if (!target.trim()) return;
    setLoading(true);
    try {
      const data = await analyzeVerseGrammar(target);
      setAnalysis(data);
      setDiscoveredNouns([
        ...allFoundNouns.filter(n => n.verse === target).map(n => n.arabic),
        ...sarfNahwFound.filter(n => n.verse === target).map(n => n.arabic)
      ]);
    } catch (err: any) {
      alert("Linguistic Engine busy. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleDiscovery = (word: string, type: string) => {
    if (activeTask === 'baqarah') {
      const exists = allFoundNouns.some(n => n.arabic === word);
      if (exists) {
        setAllFoundNouns(prev => prev.filter(n => n.arabic !== word));
        setDiscoveredNouns(prev => prev.filter(w => w !== word));
      } else if (allFoundNouns.length < 10) {
        setAllFoundNouns(prev => [...prev, { arabic: word, verse: searchQuery }]);
        setDiscoveredNouns(prev => [...prev, word]);
      }
    } else if (activeTask === 'sarf-nahw') {
      const typesMap: Record<string, string> = {
        'Ism (Noun)': 'Ism', 'Pronoun': 'Ism', "Fi'l (Verb)": "Fi'l", 'Harf (Particle)': 'Harf'
      };
      let shortType = typesMap[type] || (type.includes('Tense') ? "Fi'l" : null);
      if (!shortType) return;
      const exists = sarfNahwFound.some(n => n.arabic === word);
      if (exists) {
        setSarfNahwFound(prev => prev.filter(n => n.arabic !== word));
        setDiscoveredNouns(prev => prev.filter(w => w !== word));
      } else if (sarfNahwFound.filter(n => n.type === shortType).length < 2) {
        setSarfNahwFound(prev => [...prev, { arabic: word, verse: searchQuery, type: shortType }]);
        setDiscoveredNouns(prev => [...prev, word]);
      }
    }
  };

  return (
    <Layout 
      activeSection={activeNav} 
      onNavClick={(s) => { setActiveNav(s); setActiveTask(null); }}
    >
      <div className="max-w-7xl mx-auto space-y-12 pb-24 main-content-container">
        
        {/* PDF REPORT (HIDDEN ON SCREEN, VISIBLE ON PRINT) */}
        <div className="print-report-container p-16 bg-white">
           <div className="text-center mb-16 border-b-8 border-emerald-600 pb-12">
              <div className="flex items-center justify-center gap-4 mb-6">
                 <div className="w-16 h-16 bg-emerald-600 rounded-2xl"></div>
                 <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter">Quranic Grammar Report</h1>
              </div>
              <p className="text-2xl font-bold text-slate-500">Student: Malik Maryum • Registration: 0202</p>
              <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-2">AlQuran Institute Assignment Consolidation</p>
           </div>
           
           <div className="space-y-16">
              <section className="bg-slate-50 p-10 rounded-[3rem] border border-slate-200">
                 <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black uppercase text-emerald-700 tracking-tight">Part 1: Al-Baqarah Mission (10 Nouns)</h2>
                    <span className="px-4 py-1 bg-emerald-600 text-white rounded-full text-xs font-black uppercase">Verified</span>
                 </div>
                 <div className="grid grid-cols-4 gap-6">
                    {allFoundNouns.map((n, i) => (
                      <div key={i} className="p-6 bg-white border border-slate-200 rounded-3xl text-center shadow-sm">
                         <p className="arabic-font text-5xl font-bold mb-3">{n.arabic}</p>
                         <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Verse Ref: {n.verse}</p>
                      </div>
                    ))}
                 </div>
              </section>

              <section className="bg-slate-50 p-10 rounded-[3rem] border border-slate-200">
                 <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black uppercase text-emerald-700 tracking-tight">Part 2: Sarf & Nahw Classification</h2>
                    <span className="px-4 py-1 bg-blue-600 text-white rounded-full text-xs font-black uppercase">Core Basics</span>
                 </div>
                 <div className="grid grid-cols-3 gap-6">
                    {sarfNahwFound.map((n, i) => (
                      <div key={i} className="p-8 bg-white border border-slate-200 rounded-3xl text-center shadow-sm">
                         <p className="text-[10px] text-emerald-600 font-black uppercase tracking-[0.2em] mb-4">{n.type}</p>
                         <p className="arabic-font text-5xl font-bold mb-4">{n.arabic}</p>
                         <p className="text-[10px] text-slate-400 font-bold">Context: {n.verse}</p>
                      </div>
                    ))}
                 </div>
              </section>

              <section className="bg-emerald-50 p-12 rounded-[4rem] border-2 border-emerald-100">
                 <h2 className="text-2xl font-black uppercase text-emerald-800 mb-6 flex items-center gap-3">
                    <FileText /> Personal Research Notes
                 </h2>
                 <p className="text-xl text-slate-700 leading-relaxed italic font-medium">
                    {personalNotes || "No specific research reflections added for this session."}
                 </p>
              </section>
              
              <div className="pt-20 border-t border-slate-100 flex justify-between items-end">
                 <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.5em]">Digital Validation ID: MM-0202-QGR-FINAL</p>
                 </div>
                 <div className="text-right">
                    <div className="w-32 h-1 bg-slate-900 mb-4 ml-auto"></div>
                    <p className="text-xs font-black uppercase text-slate-900">Instructor Signature</p>
                 </div>
              </div>
           </div>
        </div>

        {/* MODAL: EXPORT HUB */}
        {showShareModal && (
          <div className="fixed inset-0 z-[600] flex items-center justify-center p-6 backdrop-blur-xl bg-slate-900/60 no-print animate-in fade-in duration-300">
             <div className="bg-white rounded-[4rem] w-full max-w-xl p-14 shadow-2xl relative border-4 border-emerald-50">
                <button onClick={() => setShowShareModal(false)} className="absolute top-10 right-10 text-slate-400 hover:text-slate-600 transition-all"><X size={28}/></button>
                <div className="text-center space-y-10">
                   <div className="w-24 h-24 bg-emerald-100 rounded-[2.5rem] flex items-center justify-center text-emerald-600 mx-auto shadow-inner"><FileText size={40} /></div>
                   <div className="space-y-3">
                      <h3 className="text-4xl font-black text-slate-800 tracking-tight">Hand-In Procedure</h3>
                      <p className="text-sm text-slate-500 font-medium px-8 leading-relaxed">Please export your work as a PDF and then notify your instructor via WhatsApp to review the file.</p>
                   </div>
                   
                   <div className="space-y-4">
                      <div className="flex flex-col gap-4">
                        <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 text-left flex items-center gap-5">
                           <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 border border-slate-100">1</div>
                           <button onClick={handlePrint} className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-3 hover:scale-105 transition-all">
                              <Printer size={20} /> Step 1: Save as PDF
                           </button>
                        </div>

                        <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 text-left flex items-center gap-5">
                           <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-100">2</div>
                           <button onClick={handleWhatsAppNotify} className="flex-1 bg-[#25D366] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-3 hover:scale-105 transition-all">
                              <MessageCircle size={20} /> Step 2: Notify via WhatsApp
                           </button>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-slate-100">
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                            <ShieldCheck size={12} className="text-emerald-500" /> Secure Academic Export Protocol
                         </p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* MAIN NAVIGATION VIEWS */}
        {activeNav === 'overview' && <WelcomeBanner />}
        {activeNav === 'overview' && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <StatsOverview />
            <GrammarLegend />
            <GrammarBasics />
          </div>
        )}

        {activeNav === 'lab' && (
          <div className="space-y-12 animate-in fade-in duration-500">
             <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4">
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSearch()} placeholder="Enter Ayah (e.g. 2:1)..." className="flex-1 px-8 py-4 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-emerald-500 outline-none font-bold" />
                <button onClick={() => handleSearch()} disabled={loading} className="bg-emerald-600 text-white px-12 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl flex items-center gap-3">
                   {loading ? <Loader2 className="animate-spin" size={20} /> : <><Sparkles size={20} /> Analyze</>}
                </button>
             </div>
             {analysis && (
                <AnalysisView 
                  analysis={analysis} isLoading={loading} discoveredNouns={discoveredNouns}
                  onToggleNoun={(word) => {
                    const wordObj = analysis.words.find(w => w.arabic === word);
                    if (wordObj) toggleDiscovery(word, wordObj.detailedType);
                  }}
                  onExplainWord={() => {}} activeTask={activeTask} isChallengeMode={!!activeTask}
                />
             )}
             <VisualLab />
          </div>
        )}

        {activeNav === 'library' && (
          <div className="animate-in fade-in duration-700">
            <ContextualCommentary onSaveToLibrary={handleSaveToLibrary} />
          </div>
        )}

        {activeNav === 'assignments' && (
          <div className="space-y-12 animate-in fade-in duration-500">
             <AssignmentBanner 
               notes={personalNotes} 
               onNotesChange={setPersonalNotes} 
               status={submissionStatus} 
               onStatusChange={setSubmissionStatus} 
               allTasksComplete={allFoundNouns.length >= 10 && sarfNahwFound.length >= 6} 
               onFinalize={() => setShowShareModal(true)}
             />
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <BaqarahTask foundCount={allFoundNouns.length} onBeginAnalysis={() => { setActiveNav('lab'); setActiveTask('baqarah'); }} />
                <SarfNahwTask foundCount={sarfNahwFound.length} onBeginAnalysis={() => { setActiveNav('lab'); setActiveTask('sarf-nahw'); }} />
             </div>
          </div>
        )}

        {activeNav === 'deploy' && (
          <div className="animate-in fade-in duration-700">
            <DeploymentGuide />
          </div>
        )}

        {activeNav === 'progress' && (
          <MyProgress history={preservedLibrary} onReview={() => setActiveNav('library')} onClear={() => setPreservedLibrary([])} />
        )}
      </div>
    </Layout>
  );
};

export default App;
