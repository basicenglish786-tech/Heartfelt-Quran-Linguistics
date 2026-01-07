
import React from 'react';
import { LayoutDashboard, GraduationCap, ClipboardList, History, Rocket, PenTool, BookMarked } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeSection?: string;
  onNavClick?: (section: string) => void;
  onShare?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeSection = 'overview', 
  onNavClick
}) => {
  return (
    <div className="flex min-h-screen bg-slate-50 transition-colors duration-500">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col sticky top-0 h-screen transition-all z-20 no-print">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-100">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 tracking-tight text-sm">AlQuran Institute</h1>
            <p className="text-[9px] text-slate-500 font-medium uppercase tracking-tighter">Heartfelt Quranic Grammar</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeSection === 'overview'} onClick={() => onNavClick?.('overview')} />
          <NavItem icon={<PenTool size={20} />} label="Analysis Lab" active={activeSection === 'lab'} onClick={() => onNavClick?.('lab')} />
          <NavItem icon={<BookMarked size={20} />} label="Linguistic Hub" active={activeSection === 'library'} onClick={() => onNavClick?.('library')} />
          <NavItem icon={<ClipboardList size={20} />} label="My Assignment" active={activeSection === 'assignments'} onClick={() => onNavClick?.('assignments')} />
          <NavItem icon={<History size={20} />} label="My Progress" active={activeSection === 'progress'} onClick={() => onNavClick?.('progress')} />
          <NavItem icon={<Rocket size={20} />} label="Deploy App" active={activeSection === 'deploy'} onClick={() => onNavClick?.('deploy')} />
        </nav>

        <div className="p-6 border-t border-slate-100">
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest text-center">Final Project Mode</p>
            <p className="text-[9px] text-emerald-600 font-bold text-center mt-1">Submit via Assignment Tab</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-30 no-print">
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-4">
               <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Assalamu alikum, Student Workspace</h2>
             </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end mr-2 text-right">
              <span className="text-sm font-bold text-slate-800 leading-tight">Malik Maryum</span>
              <span className="text-[9px] text-emerald-600 font-black uppercase tracking-widest">ID: 0202</span>
            </div>
            <div className="w-10 h-10 bg-emerald-600 rounded-2xl shadow-lg shadow-emerald-100 flex items-center justify-center text-white font-black text-sm">MM</div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-emerald-600 text-white shadow-lg font-bold' : 'text-slate-500 hover:bg-slate-50'}`}>
    <span>{icon}</span>
    <span className="text-sm">{label}</span>
  </button>
);

export default Layout;
