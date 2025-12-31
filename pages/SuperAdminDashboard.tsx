
import React from 'react';
import { User } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  Building2, 
  Users, 
  CreditCard, 
  ShieldCheck, 
  ArrowUpRight, 
  MoreHorizontal,
  Plus
} from 'lucide-react';

interface Props {
  user: User;
  onLogout: () => void;
}

const monthlyRevenue = [
  { month: 'Jan', revenue: 150000 },
  { month: 'Feb', revenue: 210000 },
  { month: 'Mar', revenue: 350000 },
  { month: 'Apr', revenue: 290000 },
  { month: 'May', revenue: 420000 },
  { month: 'Jun', revenue: 580000 },
];

const SuperAdminDashboard: React.FC<Props> = ({ user, onLogout }) => {
  return (
    <div className="bg-gray-50 min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900">Platform Control</h1>
            <p className="text-gray-500 font-medium">Monitoring {monthlyRevenue.length} months of system growth</p>
          </div>
          <button 
            onClick={onLogout}
            className="px-6 py-2.5 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all flex items-center gap-2"
          >
            Logout
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total Clinics', val: '248', icon: Building2, color: 'blue' },
            { label: 'Total Patients', val: '12.4k', icon: Users, color: 'indigo' },
            { label: 'SaaS Revenue', val: 'Rs. 5.8L', icon: CreditCard, color: 'green' },
            { label: 'Active Sessions', val: '842', icon: ShieldCheck, color: 'purple' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm group hover:shadow-xl transition-all">
              <div className={`w-14 h-14 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl flex items-center justify-center mb-6`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em] mb-1">{stat.label}</p>
              <h3 className="text-3xl font-black text-gray-900">{stat.val}</h3>
            </div>
          ))}
        </div>

        {/* Charts and Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-bold">Revenue Growth (PKR)</h3>
                <select className="bg-gray-50 border-none rounded-lg px-3 py-1 text-sm font-bold text-gray-500 outline-none">
                  <option>Year 2024</option>
                  <option>Year 2023</option>
                </select>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyRevenue}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold">Recent Clinics</h3>
                <button className="text-blue-600 font-bold text-sm hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-50">
                      <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Clinic</th>
                      <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Plan</th>
                      <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                      <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'City Hospital', plan: 'Enterprise', status: 'Active' },
                      { name: 'Health First', plan: 'Pro', status: 'Pending' },
                      { name: 'Smile Care', plan: 'Basic', status: 'Active' }
                    ].map((clinic, idx) => (
                      <tr key={idx} className="border-b border-gray-50 last:border-none group">
                        <td className="py-5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                              {clinic.name[0]}
                            </div>
                            <span className="font-bold text-gray-900">{clinic.name}</span>
                          </div>
                        </td>
                        <td className="py-5 font-medium text-gray-600">{clinic.plan}</td>
                        <td className="py-5">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${clinic.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                            {clinic.status}
                          </span>
                        </td>
                        <td className="py-5">
                          <button className="p-2 text-gray-300 hover:text-blue-600 transition-colors">
                            <ArrowUpRight className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Subscription Plans</h3>
              <div className="space-y-4">
                {[
                  { name: 'Enterprise', price: 'Rs. 9,999/mo', count: 12 },
                  { name: 'Professional', price: 'Rs. 4,999/mo', count: 56 },
                  { name: 'Starter', price: 'Rs. 1,999/mo', count: 180 }
                ].map((plan, i) => (
                  <div key={i} className="p-4 rounded-2xl border border-gray-50 bg-gray-50/50 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-gray-900">{plan.name}</p>
                      <p className="text-xs text-gray-400">{plan.price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-blue-600">{plan.count}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Clinics</p>
                    </div>
                  </div>
                ))}
                <button className="w-full mt-4 py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all">
                  <Plus className="w-5 h-5" /> Create New Plan
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-black p-8 rounded-[2.5rem] text-white">
              <div className="flex justify-between items-start mb-10">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <MoreHorizontal className="text-white/30" />
              </div>
              <h4 className="text-2xl font-black mb-2">System Health</h4>
              <p className="text-white/50 text-sm mb-10">All systems operational in PK regions.</p>
              
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/40">
                  <span>API Response</span>
                  <span className="text-green-400">99.9%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-green-400 w-[99.9%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
