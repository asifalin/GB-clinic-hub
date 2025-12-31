
import React from 'react';
import { Check, Sparkles, Zap, ShieldCheck, Trophy } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <div className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-6xl font-black text-slate-900 tracking-tighter mb-8 leading-none">Scalable Plans for <br/><span className="text-indigo-600">Every Clinic.</span></h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed">
            Simple, transparent pricing to help you grow your medical practice. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              name: 'Starter', 
              price: '1,999', 
              desc: 'Best for individual clinics.', 
              icon: Zap, 
              color: 'indigo',
              features: ['Up to 3 Doctors', 'Live Token Tracking', 'WhatsApp Notifications', 'Basic Analytics', 'Standard Support']
            },
            { 
              name: 'Professional', 
              price: '4,999', 
              desc: 'Ideal for medium hospitals.', 
              icon: Sparkles, 
              color: 'cyan',
              popular: true,
              features: ['Up to 10 Doctors', 'Full Queue Analytics', 'Patient History Management', 'Priority Email Support', 'Custom Branding', 'Advanced Reporting']
            },
            { 
              name: 'Enterprise', 
              price: '9,999', 
              desc: 'For healthcare chains.', 
              icon: Trophy, 
              color: 'slate',
              features: ['Unlimited Doctors', 'Multi-location Management', 'Dedicated Manager', 'API Access', 'Custom Training', '24/7 Phone Support']
            }
          ].map((plan, i) => (
            <div key={i} className={`relative bg-white p-10 rounded-[3.5rem] border ${plan.popular ? 'border-indigo-600 shadow-3xl' : 'border-slate-100 shadow-xl'} flex flex-col transition-all hover:scale-105`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-${plan.color}-50 text-${plan.color}-600`}>
                <plan.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">{plan.name}</h3>
              <p className="text-slate-400 text-sm font-medium mb-8">{plan.desc}</p>
              
              <div className="flex items-baseline gap-1 mb-10">
                <span className="text-slate-400 text-lg font-bold">Rs.</span>
                <span className="text-5xl font-black text-slate-900">{plan.price}</span>
                <span className="text-slate-400 font-bold">/mo</span>
              </div>

              <div className="space-y-4 mb-12 flex-grow">
                {plan.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-sm font-medium text-slate-600">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-5 rounded-[1.5rem] font-black transition-all ${plan.popular ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'bg-slate-50 text-slate-900 hover:bg-slate-100'}`}>
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
           <div className="inline-flex items-center gap-2 p-4 rounded-3xl bg-slate-100 border border-slate-200">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <p className="text-sm font-bold text-slate-600">30-Day Money Back Guarantee. No questions asked.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
