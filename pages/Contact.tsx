
import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50">
      <section className="py-24 bg-indigo-600 text-white text-center">
        <h1 className="text-6xl font-black tracking-tighter mb-4">Contact Support</h1>
        <p className="text-xl text-indigo-100 max-w-xl mx-auto font-medium">
          Have questions about the platform? We're here to help you 24/7.
        </p>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1 space-y-8">
            <h2 className="text-3xl font-black text-slate-900">Get in Touch</h2>
            <p className="text-slate-500 font-medium">Whether you're a patient with a booking query or a clinic wanting to join, drop us a message.</p>
            
            <div className="space-y-6 pt-8">
               <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center text-indigo-600 shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email Us</h4>
                    <p className="text-sm text-slate-500">support@medtoken.pk</p>
                  </div>
               </div>
               <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center text-indigo-600 shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Call Us</h4>
                    <p className="text-sm text-slate-500">+92 (051) 123-4567</p>
                  </div>
               </div>
               <div className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center text-indigo-600 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Headquarters</h4>
                    <p className="text-sm text-slate-500">G-11 Markaz, Islamabad, Pakistan</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-slate-100">
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Your Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-indigo-600 outline-none font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-indigo-600 outline-none font-bold" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Subject</label>
                  <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-indigo-600 outline-none font-bold">
                    <option>General Inquiry</option>
                    <option>Clinic Partnership</option>
                    <option>Technical Support</option>
                    <option>Billing Question</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Message</label>
                  <textarea placeholder="How can we help?" rows={5} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-indigo-600 outline-none font-bold resize-none"></textarea>
                </div>
                <button className="w-full py-5 bg-indigo-600 text-white font-black rounded-3xl shadow-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3">
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 text-center">
         <div className="p-16 bg-slate-900 rounded-[4rem] text-white">
            <MessageSquare className="w-12 h-12 text-cyan-400 mx-auto mb-8" />
            <h3 className="text-3xl font-black mb-4">Prefer Live Chat?</h3>
            <p className="text-slate-400 mb-10 max-w-md mx-auto">Our support team is active on WhatsApp for quick resolutions.</p>
            <button className="px-10 py-4 bg-emerald-500 text-white font-black rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20">
               Chat on WhatsApp
            </button>
         </div>
      </section>
    </div>
  );
};

export default Contact;
