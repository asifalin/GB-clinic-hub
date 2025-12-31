
import React from 'react';
import { User, UserRole } from '../types';
import { LayoutDashboard, LogIn, LogOut, Ticket, Home, Info, CreditCard, Mail } from 'lucide-react';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: User | null;
  onLogout: () => void;
}

const PublicNavbar: React.FC<Props> = ({ activeTab, setActiveTab, currentUser, onLogout }) => {
  return (
    <nav className="bg-white/90 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setActiveTab('home')}>
            <div className="bg-indigo-600 p-2.5 rounded-2xl group-hover:rotate-6 transition-transform shadow-lg shadow-indigo-200">
              <Ticket className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">
              GB<span className="text-indigo-600"> Clinics HUB</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            {[
              { id: 'home', label: 'Home', icon: Home },
              { id: 'about', label: 'About', icon: Info },
              { id: 'pricing', label: 'Pricing', icon: CreditCard },
              { id: 'contact', label: 'Contact', icon: Mail },
              { id: 'my-tokens', label: 'My Tokens', icon: Ticket },
            ].map((item) => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${activeTab === item.id ? 'text-indigo-600 bg-indigo-50' : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'}`}
              >
                <item.icon className="w-4 h-4" /> {item.label}
              </button>
            ))}
            
            <div className="h-6 w-px bg-slate-200 mx-4"></div>

            {!currentUser ? (
              <button 
                onClick={() => setActiveTab('login')}
                className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-[1.25rem] text-sm font-black hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 hover:shadow-indigo-200 hover:scale-105"
              >
                <LogIn className="w-4 h-4" /> Partner Login
              </button>
            ) : (
              <div className="flex items-center gap-4 pl-4">
                <button 
                  onClick={() => {
                    if (currentUser.role === UserRole.CLINIC_ADMIN) setActiveTab('clinic-admin');
                    else if (currentUser.role === UserRole.DOCTOR) setActiveTab('doctor-panel');
                    else if (currentUser.role === UserRole.SUPER_ADMIN) setActiveTab('super-admin');
                  }}
                  className="px-6 py-3 bg-indigo-600 text-white text-sm font-black rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  Go to Dashboard
                </button>
                <button 
                  onClick={onLogout}
                  className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;
