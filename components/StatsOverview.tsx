
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { CheckCircle, Clock, BookOpen, Star } from 'lucide-react';

const mockActivity = [
  { name: 'Mon', score: 85 },
  { name: 'Tue', score: 92 },
  { name: 'Wed', score: 78 },
  { name: 'Thu', score: 95 },
  { name: 'Fri', score: 88 },
  { name: 'Sat', score: 94 },
  { name: 'Sun', score: 91 },
];

const mockPOS = [
  { name: 'Ism (Noun)', count: 420 },
  { name: "Fi'l (Verb)", count: 180 },
  { name: 'Harf (Part.)', count: 140 },
];

const StatsOverview: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
      {/* Quick Stats */}
      <StatCard icon={<CheckCircle className="text-emerald-500" />} label="Verses Analyzed" value="128" sub="Top 5% of class" />
      <StatCard icon={<Star className="text-amber-500" />} label="Avg. Accuracy" value="94.2%" sub="+2.1% from last week" />
      <StatCard icon={<BookOpen className="text-blue-500" />} label="Words Mastered" value="2,410" sub="74% of vocabulary" />
      <StatCard icon={<Clock className="text-purple-500" />} label="Study Hours" value="14.5h" sub="This month" />

      {/* Charts */}
      <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Mastery Trend</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockActivity}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" hide />
              <Tooltip />
              <Area type="monotone" dataKey="score" stroke="#059669" fillOpacity={1} fill="url(#colorScore)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Grammatical Breakdown</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockPOS} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
              <Tooltip cursor={{ fill: '#f8fafc' }} />
              <Bar dataKey="count" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, sub }: { icon: React.ReactNode, label: string, value: string, subText?: string, sub?: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
    </div>
    <div className="flex flex-col">
      <span className="text-2xl font-bold text-slate-800">{value}</span>
      <span className="text-xs text-slate-400 mt-1">{sub}</span>
    </div>
  </div>
);

export default StatsOverview;
