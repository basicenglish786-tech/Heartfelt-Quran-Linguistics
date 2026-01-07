
import React from 'react';
/* Added Download to imports */
import { Globe, Server, CheckCircle2, ShieldCheck, AlertCircle, Rocket, ExternalLink, ArrowRight, Printer, Download } from 'lucide-react';

const DeploymentGuide: React.FC = () => {
  return (
    <div className="bg-white rounded-[3rem] p-10 md:p-16 border-2 border-emerald-50 shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-40 -mr-40 -mt-40"></div>
      
      <div className="relative z-10 space-y-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-emerald-600 rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-emerald-200">
              <Rocket size={32} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-slate-800 tracking-tight">Make Your App Public</h3>
              <p className="text-xs text-emerald-600 font-bold uppercase tracking-[0.3em] mt-2">Solving the 404 Problem Forever</p>
            </div>
          </div>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-all"
          >
            <Printer size={18} /> Export PDF Instead
          </button>
        </div>

        <div className="bg-amber-50 p-8 rounded-[2.5rem] border-2 border-amber-100 flex gap-6 items-start">
          <AlertCircle className="text-amber-600 shrink-0 mt-1" size={32} />
          <div className="space-y-4">
            <h4 className="font-black text-amber-900 text-lg uppercase tracking-tight">Why is your link showing a 404 Error?</h4>
            <p className="text-sm text-amber-800 leading-relaxed font-medium">
              You are currently in a <b>Private Development Session</b>. The URL starting with <code className="bg-amber-100 px-2 py-1 rounded">localhost</code> or <code className="bg-amber-100 px-2 py-1 rounded">webcontainer</code> is a secret tunnel to your private computer. It <b>cannot be opened by others</b>. To fix this, you must host your files on a public web server.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <DeployCard 
            icon={<Download className="text-blue-500" />}
            title="1. Download Files" 
            desc="Download the ZIP folder of your project files from the editor's menu."
          />
          <DeployCard 
            icon={<ArrowRight className="text-emerald-500" />}
            title="2. Visit Vercel.com" 
            desc="Go to Vercel or Netlify. Create a free account (takes 1 minute)."
          />
          <DeployCard 
            icon={<Globe className="text-purple-500" />}
            title="3. Drop to Upload" 
            desc="Drag and drop your project folder onto their 'New Project' area. Done!"
          />
        </div>

        <div className="p-10 bg-emerald-950 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-10 border-b-[12px] border-emerald-600 shadow-2xl">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-400">
               <ShieldCheck size={40} />
            </div>
            <div className="max-w-md">
              <h4 className="text-xl font-black mb-2">The "Magic Link" Protocol</h4>
              <p className="text-sm text-emerald-100/60 leading-relaxed font-medium">
                Once you host your app, the <b>Magic Link</b> button in your workspace will generate a public URL that your instructor can visit anytime.
              </p>
            </div>
          </div>
          <a 
            href="https://vercel.com/docs/deployments/overview" 
            target="_blank" 
            className="bg-white text-emerald-900 px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-50 transition-all flex items-center gap-2"
          >
            Read Hosting Guide <ExternalLink size={14} />
          </a>
        </div>

        <div className="text-center pt-8">
           <p className="text-[10px] text-slate-300 font-bold uppercase tracking-[0.5em]">Linguistic Deployment Engine v4.0 Alpha</p>
        </div>
      </div>
    </div>
  );
};

const DeployCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 relative group hover:border-emerald-200 transition-all flex flex-col items-center text-center">
    <div className="w-14 h-14 bg-white border border-slate-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-all">
      {icon}
    </div>
    <h4 className="font-black text-slate-800 text-base mb-3 uppercase tracking-tight">{title}</h4>
    <p className="text-xs text-slate-500 leading-relaxed font-medium px-4">{desc}</p>
  </div>
);

export default DeploymentGuide;
