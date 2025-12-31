
import React, { useState } from 'react';
import { User, Doctor } from '../types';
import { MOCK_CLINICS, MOCK_DOCTORS } from '../mockData';
import { 
  Users, 
  UserPlus, 
  Settings, 
  LayoutDashboard, 
  LogOut, 
  TrendingUp, 
  Calendar,
  MoreVertical,
  Plus
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface Props {
  user: User;
  onLogout: () => void;
}

const data = [
  { name: 'Mon', patients: 45, revenue: 22000 },
  { name: 'Tue', patients: 52, revenue: 26000 },
  { name: 'Wed', patients: 48, revenue: 24000 },
  { name: 'Thu', patients: 61, revenue: 30500 },
  { name: 'Fri', patients: 55, revenue: 27500 },
  { name: 'Sat', patients: 67, revenue: 33500 },
  { name: 'Sun', patients: 40, revenue: 20000 },
];

const ClinicAdminDashboard: React.FC<Props> = ({ user, onLogout }) => {
  const [activeView, setActiveView] = useState<'overview' | 'doctors' | 'settings'>('overview');
  const clinic = MOCK_CLINICS.find(c => c.id === user.clinicId);
  const clinicDoctors = MOCK_DOCTORS.filter(d => d.clinicId === user.clinicId);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r h-full flex flex-col hidden lg:flex">
        <div className="p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">Admin Panel</span>
          </div>
        </div>
        
        <nav className="flex-grow p-4 space-y-2">
          <button 
            onClick={() => setActiveView('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeView === 'overview' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            <LayoutDashboard className="w-5 h-5" /> Overview
          </button>
          <button 
            onClick={() => setActiveView('doctors')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeView === 'doctors' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            <Users className="w-5 h-5" /> Doctors
          </button>
          <button 
            onClick={() => setActiveView('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeView === 'settings' ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            <Settings className="w-5 h-5" /> Settings
          </button>
        </nav>

        <div className="p-4 border-t">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-bold"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow overflow-y-auto p-4 md:p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900">{clinic?.name}</h1>
            <p className="text-gray-500">Welcome back, {user.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-white p-2.5 rounded-full border border-gray-200 shadow-sm relative">
              <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
              <Calendar className="w-5 h-5 text-gray-500" />
            </button>
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
              <img src="https://i.pravatar.cc/100?u=admin" alt="Admin" />
            </div>
          </div>
        </header>

        {activeView === 'overview' && (
          <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Today Patients', val: '142', growth: '+12%', icon: Users, color: 'blue' },
                { label: 'Total Revenue', val: 'Rs. 42.5k', growth: '+8.4%', icon: TrendingUp, color: 'green' },
                { label: 'Active Doctors', val: '8', growth: '0%', icon: UserPlus, color: 'indigo' },
                { label: 'Pending Tokens', val: '24', growth: '-5%', icon: Calendar, color: 'orange' }
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 bg-${stat.color}-50 text-${stat.color}-600`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">{stat.label}</p>
                  <div className="flex items-end justify-between mt-2">
                    <h3 className="text-3xl font-black text-gray-900">{stat.val}</h3>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.growth.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {stat.growth}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold mb-8">Weekly Patient Flow</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: '#f8fafc' }}
                      />
                      <Bar dataKey="patients" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold mb-8">Revenue Analysis (PKR)</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'doctors' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Manage Doctors</h2>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all">
                <Plus className="w-5 h-5" /> Add Doctor
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clinicDoctors.map(doctor => (
                <div key={doctor.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-4 right-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <MoreVertical className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                    <img src={doctor.photo} alt={doctor.name} className="w-16 h-16 rounded-2xl object-cover shadow-sm" />
                    <div>
                      <h4 className="font-bold text-gray-900">{doctor.name}</h4>
                      <p className="text-sm text-blue-600">{doctor.specialization}</p>
                    </div>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Total Patients</span>
                      <span className="font-bold">124</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Today's Tokens</span>
                      <span className="font-bold">{doctor.lastToken}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Consultation Fee</span>
                      <span className="font-bold">Rs. {doctor.fee}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded-xl border border-gray-100 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">Edit</button>
                    <button className="flex-1 py-2 rounded-xl bg-blue-50 text-sm font-bold text-blue-600 hover:bg-blue-100 transition-colors">Queue</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClinicAdminDashboard;
