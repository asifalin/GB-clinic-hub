
import React from 'react';
import { ShieldCheck, Heart, Sparkles, Target } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-slate-50">
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">Digitizing <span className="text-cyan-400">Care.</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            MedToken is on a mission to solve the healthcare access problem in Pakistan through smart technology and patient-first design.
          </p>
        </div>
      </section>

      <section className="py-32 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl font-black text-slate-900 mb-8 tracking-tight">The Vision for Tomorrow</h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-8">
              We believe that no one should have to stand in a line for hours just to see a doctor. In a world where everything is on-demand, healthcare shouldn't be left behind.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed mb-12">
              MedToken was founded in Islamabad with a simple goal: create a system that respects the patient's time and gives doctors the tools they need to focus on what matters most—healing.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 bg-white rounded-3xl shadow-lg border border-slate-100">
                <Target className="w-8 h-8 text-indigo-600 mb-4" />
                <h4 className="font-black text-slate-900 mb-2">Efficiency</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Optimized Queues</p>
              </div>
              <div className="p-6 bg-white rounded-3xl shadow-lg border border-slate-100">
                <Heart className="w-8 h-8 text-cyan-500 mb-4" />
                <h4 className="font-black text-slate-900 mb-2">Empathy</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Patient Focused</p>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square rounded-[4rem] overflow-hidden shadow-3xl">
                <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80" alt="Hospital Tech" className="w-full h-full object-cover" />
             </div>
             <div className="absolute -bottom-10 -left-10 bg-indigo-600 text-white p-10 rounded-[2.5rem] shadow-2xl max-w-xs">
                <Sparkles className="w-8 h-8 mb-4 text-cyan-400" />
                <p className="font-bold text-lg">100% Proudly Made in Pakistan</p>
             </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black mb-4 tracking-tight">Core Principles</h2>
            <p className="text-slate-400 font-medium">What drives us every single day</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Security First', desc: 'Patient data is encrypted and secure using industry-standard protocols.', icon: ShieldCheck },
              { title: 'Accessibility', desc: 'Designed for every Pakistani, regardless of technical expertise.', icon: Sparkles },
              { title: 'Transparency', desc: 'Clear pricing, live status, and honest wait times.', icon: Target }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-12 rounded-[3rem] backdrop-blur-xl">
                 <item.icon className="w-12 h-12 text-cyan-400 mb-8" />
                 <h3 className="text-2xl font-black mb-4">{item.title}</h3>
                 <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
