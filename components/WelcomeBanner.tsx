
import React from 'react';
import { Sparkles, Heart, BookOpen, ShieldCheck, Stars } from 'lucide-react';

const WelcomeBanner: React.FC = () => {
  return (
    <div className="relative w-full h-[480px] rounded-[3.5rem] overflow-hidden shadow-[0_20px_50px_rgba(5,150,105,0.15)] border-4 border-white/80 mb-12 group">
      <img src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=2000&auto=format&fit=crop" alt="Sacred Quranic Manuscript" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#064e3b]/95 via-[#064e3b]/70 to-transparent" />
      <div className="relative h-full flex flex-col justify-center p-10 md:p-20 space-y-8">
        <div className="flex items-center gap-4">
          <div className="bg-amber-400/20 backdrop-blur-xl p-3 rounded-2xl border border-amber-400/30">
            <Stars className="text-amber-300" size={24} />
          </div>
          <div>
            <span className="text-amber-200 text-[10px] font-black tracking-[0.4em] uppercase block leading-none mb-1">Divine Legacy of Al-Quran</span>
            <span className="text-white/60 text-[9px] font-bold tracking-widest uppercase">Malik Maryum • Reg No: 0202</span>
          </div>
        </div>

        <div className="space-y-4 max-w-2xl">
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] drop-shadow-2xl">
            Heartfelt <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-200 italic font-['Amiri']">Linguistics</span>
          </h2>
          <div className="h-1.5 w-32 bg-gradient-to-r from-amber-400 to-transparent rounded-full" />
          <p className="text-emerald-50/80 text-lg md:text-xl font-medium leading-relaxed max-w-xl animate-in fade-in duration-1000">
            Welcome to a sanctuary of linguistic devotion. This is a space where the profound depths of divine syntax become a bridge between the soul and the eternal source of wisdom. Here, every root word uncovered is an invitation to witness the miracle of revelation—guiding the heart toward spiritual clarity and the intellect toward a deeper understanding of the divine word.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <Badge icon={<ShieldCheck size={16} />} label="Preserved Syntax" color="text-emerald-300" />
          <Badge icon={<BookOpen size={16} />} label="Sacred Morphology" color="text-amber-300" />
          <Badge icon={<Heart size={16} />} label="Linguistic Devotion" color="text-red-300" />
        </div>
      </div>
    </div>
  );
};

const Badge = ({ icon, label, color }: { icon: React.ReactNode, label: string, color: string }) => (
  <div className="flex items-center gap-2.5 px-5 py-2.5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 group-hover:bg-white/10 transition-all shadow-xl">
    <div className={`${color}`}>{icon}</div>
    <span className="text-[10px] font-black text-white uppercase tracking-widest">{label}</span>
  </div>
);

export default WelcomeBanner;
