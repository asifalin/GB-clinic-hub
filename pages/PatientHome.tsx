
import React, { useState } from 'react';
import { MOCK_CLINICS } from '../mockData';
import { Clinic } from '../types';
import { Search, MapPin, Star, Clock, ChevronRight, Sparkles, ShieldCheck, Zap, Users, Trophy, MessageCircle } from 'lucide-react';

interface Props {
  onSelectClinic: (clinic: Clinic) => void;
}

const PatientHome: React.FC<Props> = ({ onSelectClinic }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cityFilter, setCityFilter] = useState('');

  const filteredClinics = MOCK_CLINICS.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (cityFilter === '' || c.city === cityFilter)
  );

  const cities = Array.from(new Set(MOCK_CLINICS.map(c => c.city)));

  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-6 bg-slate-900 text-white">
        <div className="absolute top-0 right-0 -mt-24 -mr-24 w-[40rem] h-[40rem] bg-indigo-600/30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 -mb-24 -ml-24 w-[30rem] h-[30rem] bg-cyan-600/20 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-[10px] font-black uppercase tracking-[0.2em] mb-10 backdrop-blur-md">
            <Sparkles className="w-4 h-4" /> Reimagining Healthcare in Pakistan
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
            Stop Waiting, <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Start Healing.</span>
          </h1>
          <p className="text-xl text-slate-400 mb-14 max-w-2xl mx-auto font-medium leading-relaxed">
            The simplest way to book tokens and visit your doctor. Real-time queue tracking from your home.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto bg-white/10 backdrop-blur-2xl p-4 rounded-[2.5rem] border border-white/10 shadow-3xl">
            <div className="flex-grow flex items-center px-8 bg-white/5 rounded-3xl border border-white/5 focus-within:border-cyan-400/50 transition-colors">
              <Search className="text-cyan-400 mr-4 w-6 h-6" />
              <input 
                type="text" 
                placeholder="Clinic name, doctor or specialty..." 
                className="w-full py-5 text-white bg-transparent outline-none placeholder:text-slate-500 font-bold"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center px-8 bg-white/5 rounded-3xl border border-white/5 min-w-[240px]">
              <MapPin className="text-cyan-400 mr-4 w-6 h-6" />
              <select 
                className="w-full py-5 text-white bg-transparent outline-none cursor-pointer font-bold appearance-none"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
              >
                <option value="" className="text-slate-900">All Cities</option>
                {cities.map(city => (
                  <option key={city} value={city} className="text-slate-900">{city}</option>
                ))}
              </select>
            </div>
            <button className="bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-cyan-500 hover:to-cyan-600 text-white font-black py-5 px-12 rounded-[1.5rem] transition-all shadow-2xl shadow-indigo-500/20 hover:scale-105 active:scale-95">
              Search Now
            </button>
          </div>
        </div>
      </section>

      {/* Trust Statistics */}
      <section className="max-w-7xl mx-auto -mt-12 relative z-20 px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Tokens', val: '124K+', icon: Zap, color: 'indigo' },
            { label: 'Verified Clinics', val: '450+', icon: ShieldCheck, color: 'cyan' },
            { label: 'Happy Patients', val: '80K+', icon: Users, color: 'indigo' },
            { label: 'Awards Won', val: '12', icon: Trophy, color: 'cyan' }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex flex-col items-center text-center">
              <div className={`w-12 h-12 rounded-2xl mb-4 flex items-center justify-center bg-${stat.color}-50 text-${stat.color}-600`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <h4 className="text-3xl font-black text-slate-900">{stat.val}</h4>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-32 max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black text-slate-900 tracking-tight mb-4">How it Works</h2>
          <p className="text-slate-500 font-medium">Getting medical help has never been this easy</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { title: 'Search & Pick', desc: 'Find verified doctors and clinics in your city with live status.', icon: '01' },
            { title: 'Book Instantly', desc: 'Take a token by paying a small advance via Easypaisa or JazzCash.', icon: '02' },
            { title: 'Skip the Line', desc: 'Track your position live and visit only when your turn is near.', icon: '03' }
          ].map((step, i) => (
            <div key={i} className="relative group">
              <span className="text-9xl font-black text-slate-100 absolute -top-12 -left-4 group-hover:text-indigo-50 transition-colors">{step.icon}</span>
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Listing Section */}
      <section className="py-24 bg-white rounded-[4rem] shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">Verified Clinics</h2>
              <p className="text-slate-500 font-medium">Top performing healthcare centers in your region</p>
            </div>
            <div className="flex gap-2">
               <button className="px-6 py-2 rounded-full border border-slate-100 text-xs font-bold text-slate-500 hover:bg-slate-50">Filter</button>
               <button className="px-6 py-2 rounded-full bg-slate-900 text-white text-xs font-bold">Newest</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredClinics.map(clinic => (
              <div 
                key={clinic.id} 
                className="group bg-slate-50 rounded-[3rem] border border-slate-100 overflow-hidden hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] hover:-translate-y-3 transition-all duration-500 cursor-pointer"
                onClick={() => onSelectClinic(clinic)}
              >
                <div className="relative h-72 overflow-hidden">
                  <img src={clinic.logo} alt={clinic.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  <div className={`absolute top-8 right-8 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-xl ${clinic.isOpen ? 'bg-indigo-600/90 text-white' : 'bg-rose-500/90 text-white'}`}>
                    {clinic.isOpen ? 'Accepting Patients' : 'Closed'}
                  </div>
                </div>
                <div className="p-10 -mt-8 relative z-10 bg-slate-50 rounded-t-[3rem]">
                  <h3 className="text-2xl font-black text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{clinic.name}</h3>
                  <div className="flex items-center text-slate-400 text-sm mb-8 font-bold">
                    <MapPin className="w-4 h-4 mr-2 text-indigo-500" /> {clinic.city}
                  </div>
                  
                  <div className="flex items-center justify-between pt-8 border-t border-slate-200">
                    <div className="flex items-center text-slate-500 text-xs font-bold">
                      <Clock className="w-4 h-4 mr-2 text-indigo-600" /> {clinic.timing}
                    </div>
                    <div className="w-12 h-12 bg-white text-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-indigo-600 group-hover:text-white transition-all transform group-hover:rotate-12">
                      <ChevronRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-white mb-10 shadow-xl">
               <MessageCircle className="w-8 h-8" />
            </div>
            <h2 className="text-6xl font-black text-slate-900 tracking-tighter mb-8 leading-tight">Trusted by Doctors <br/>& Patients Alike.</h2>
            <p className="text-xl text-slate-500 leading-relaxed font-medium mb-12">
              "Since we implemented MedToken, our waiting room congestion has dropped by 85%. Patients are happier, and our staff is less stressed."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://i.pravatar.cc/100?u=doc" alt="Avatar" />
              </div>
              <div>
                <p className="font-black text-slate-900 text-lg leading-none mb-1">Dr. Fawad Ahmed</p>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Medical Director, Shifa Health</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-8 mt-12">
               <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-50">
                  <p className="text-slate-600 font-medium mb-6">"Finally an app that works in Pakistan. Easypaisa payment makes it so easy."</p>
                  <p className="font-bold text-sm">Amna J.</p>
               </div>
               <div className="bg-indigo-600 p-8 rounded-[2.5rem] shadow-lg text-white">
                  <p className="text-white/80 font-medium mb-6">"The live tracking saved me 2 hours of waiting today. Absolute game changer!"</p>
                  <p className="font-bold text-sm">Zubair Malik</p>
               </div>
            </div>
            <div className="space-y-8">
               <div className="bg-cyan-500 p-8 rounded-[2.5rem] shadow-lg text-white">
                  <p className="text-white/80 font-medium mb-6">"User interface is beautiful and so fast. Very premium experience."</p>
                  <p className="font-bold text-sm">Khadija K.</p>
               </div>
               <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-50">
                  <p className="text-slate-600 font-medium mb-6">"My clinic runs so much smoother now. Highly recommend for doctors."</p>
                  <p className="font-bold text-sm">Dr. Raza</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Provider CTA */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent"></div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 relative z-10 tracking-tight">Own a Clinic?</h2>
          <p className="text-xl text-slate-400 mb-14 max-w-2xl mx-auto relative z-10 font-medium">
            Join Pakistan's fastest growing healthcare network. Manage tokens, staff, and revenue from one powerful dashboard.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
            <button className="px-12 py-5 bg-white text-slate-900 font-black rounded-3xl hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95 shadow-2xl">
              Register My Clinic
            </button>
            <button className="px-12 py-5 bg-white/5 text-white font-black rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
              Schedule a Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PatientHome;
