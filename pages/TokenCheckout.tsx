
import React, { useState, useEffect } from 'react';
import { Doctor, Clinic, TokenRecord, TokenStatus } from '../types';
import { ShieldCheck, User, Phone, CheckCircle, Info, Landmark, Smartphone, Wallet, ArrowLeft, Lock, ArrowRight, Ticket, BellRing, Fingerprint } from 'lucide-react';

interface Props {
  doctor: Doctor;
  clinic: Clinic;
  onConfirm: (token: TokenRecord) => void;
  onCancel: () => void;
}

type CheckoutStep = 'form' | 'method_select' | 'details_entry' | 'awaiting_approval' | 'processing';

const TokenCheckout: React.FC<Props> = ({ doctor, clinic, onConfirm, onCancel }) => {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [paymentDetails, setPaymentDetails] = useState({ accountNo: '', accountTitle: '' });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<CheckoutStep>('form');
  const [paymentMethod, setPaymentMethod] = useState<'easypaisa' | 'jazzcash' | 'bank' | null>(null);

  const advanceFee = doctor.fee / 2;

  const handleProcessPaymentRequest = () => {
    if (paymentMethod === 'bank') {
      setStep('processing');
      simulateFinalProcessing();
    } else {
      setStep('awaiting_approval');
    }
  };

  const simulateFinalProcessing = () => {
    setLoading(true);
    setTimeout(() => {
      const newToken: TokenRecord = {
        id: Math.random().toString(36).substr(2, 9),
        tokenNumber: doctor.lastToken + 1,
        patientName: formData.name,
        patientPhone: formData.phone,
        doctorId: doctor.id,
        clinicId: clinic.id,
        status: TokenStatus.WAITING,
        timestamp: Date.now(),
        paidAdvance: advanceFee
      };
      onConfirm(newToken);
      setLoading(false);
    }, 3000);
  };

  const renderStepContent = () => {
    const brandColor = paymentMethod === 'easypaisa' ? 'emerald' : paymentMethod === 'jazzcash' ? 'rose' : 'slate';
    const activeBg = paymentMethod === 'easypaisa' ? 'bg-emerald-600' : paymentMethod === 'jazzcash' ? 'bg-rose-600' : 'bg-slate-900';

    switch (step) {
      case 'form':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-2 gap-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
              <div className="flex flex-col">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Queue Token</p>
                <p className="text-3xl font-black text-emerald-600">#{doctor.lastToken + 1}</p>
              </div>
              <div className="text-right flex flex-col items-end">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Wait Duration</p>
                <p className="text-2xl font-black text-slate-800">~{ (doctor.lastToken - doctor.currentToken + 1) * 15 } min</p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="group">
                <label className="block text-xs font-black text-slate-500 mb-2 uppercase tracking-widest group-focus-within:text-emerald-600 transition-colors">Patient Name</label>
                <div className="flex items-center px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-50 focus-within:border-emerald-500 transition-all">
                  <User className="w-5 h-5 text-slate-400 mr-3" />
                  <input 
                    type="text" 
                    placeholder="Full Name"
                    className="w-full bg-transparent outline-none font-bold text-slate-900"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>
              <div className="group">
                <label className="block text-xs font-black text-slate-500 mb-2 uppercase tracking-widest group-focus-within:text-emerald-600 transition-colors">WhatsApp / Mobile</label>
                <div className="flex items-center px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-50 focus-within:border-emerald-500 transition-all">
                  <Phone className="w-5 h-5 text-slate-400 mr-3" />
                  <input 
                    type="tel" 
                    placeholder="03xx xxxxxxx"
                    className="w-full bg-transparent outline-none font-bold text-slate-900"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 flex gap-4">
              <Info className="w-6 h-6 text-amber-600 shrink-0" />
              <p className="text-xs text-amber-900 font-medium leading-relaxed">
                Confirm your slot by paying <span className="font-bold">Rs. {advanceFee}</span> (50% advance). This will be subtracted from your final clinic fee.
              </p>
            </div>

            <div className="flex gap-4 pt-6">
              <button onClick={onCancel} className="flex-1 py-5 text-slate-500 font-black rounded-2xl hover:bg-slate-50 transition-all">
                Cancel
              </button>
              <button 
                disabled={!formData.name || !formData.phone}
                onClick={() => setStep('method_select')}
                className="flex-[2] py-5 bg-emerald-600 text-white font-black rounded-2xl shadow-2xl shadow-emerald-200 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02]"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        );

      case 'method_select':
        return (
          <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
             <div className="text-center mb-8">
              <h3 className="text-2xl font-black text-slate-900">Secure Gateway</h3>
              <p className="text-slate-400 text-sm font-medium">Select a payment provider to continue</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={() => setPaymentMethod('easypaisa')}
                className={`group relative flex items-center justify-between p-6 rounded-3xl border-2 transition-all ${paymentMethod === 'easypaisa' ? 'border-emerald-500 bg-emerald-500 text-white shadow-2xl shadow-emerald-200' : 'border-slate-100 bg-white hover:border-emerald-200 text-slate-900'}`}
              >
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${paymentMethod === 'easypaisa' ? 'bg-white text-emerald-600' : 'bg-emerald-500 text-white'}`}>
                    <Wallet className="w-7 h-7" />
                  </div>
                  <div className="text-left">
                    <p className="font-black text-lg">Easypaisa</p>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${paymentMethod === 'easypaisa' ? 'text-white/70' : 'text-slate-400'}`}>Mobile Wallet</p>
                  </div>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${paymentMethod === 'easypaisa' ? 'border-white bg-white/20' : 'border-slate-100'}`}>
                  {paymentMethod === 'easypaisa' ? <CheckCircle className="w-4 h-4" /> : <ArrowRight className="w-4 h-4 text-slate-300" />}
                </div>
              </button>

              <button 
                onClick={() => setPaymentMethod('jazzcash')}
                className={`group relative flex items-center justify-between p-6 rounded-3xl border-2 transition-all ${paymentMethod === 'jazzcash' ? 'border-rose-600 bg-rose-600 text-white shadow-2xl shadow-rose-200' : 'border-slate-100 bg-white hover:border-rose-200 text-slate-900'}`}
              >
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${paymentMethod === 'jazzcash' ? 'bg-white text-rose-600' : 'bg-rose-600 text-white'}`}>
                    <Smartphone className="w-7 h-7" />
                  </div>
                  <div className="text-left">
                    <p className="font-black text-lg">JazzCash</p>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${paymentMethod === 'jazzcash' ? 'text-white/70' : 'text-slate-400'}`}>Mobile Wallet</p>
                  </div>
                </div>
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${paymentMethod === 'jazzcash' ? 'border-white bg-white/20' : 'border-slate-100'}`}>
                  {paymentMethod === 'jazzcash' ? <CheckCircle className="w-4 h-4" /> : <ArrowRight className="w-4 h-4 text-slate-300" />}
                </div>
              </button>

              <button 
                onClick={() => setPaymentMethod('bank')}
                className={`group relative flex items-center justify-between p-6 rounded-3xl border-2 transition-all ${paymentMethod === 'bank' ? 'border-slate-900 bg-slate-900 text-white shadow-2xl shadow-slate-200' : 'border-slate-100 bg-white hover:border-slate-300 text-slate-900'}`}
              >
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${paymentMethod === 'bank' ? 'bg-white text-slate-900' : 'bg-slate-900 text-white'}`}>
                    <Landmark className="w-7 h-7" />
                  </div>
                  <div className="text-left">
                    <p className="font-black text-lg">Bank Transfer</p>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${paymentMethod === 'bank' ? 'text-white/70' : 'text-slate-400'}`}>IBFT / Raast</p>
                  </div>
                </div>
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${paymentMethod === 'bank' ? 'border-white bg-white/20' : 'border-slate-100'}`}>
                  {paymentMethod === 'bank' ? <CheckCircle className="w-4 h-4" /> : <ArrowRight className="w-4 h-4 text-slate-300" />}
                </div>
              </button>
            </div>

            <div className="flex gap-4 pt-8">
              <button onClick={() => setStep('form')} className="p-4 text-slate-400 hover:text-slate-900 transition-colors"><ArrowLeft /></button>
              <button 
                disabled={!paymentMethod}
                onClick={() => setStep('details_entry')}
                className="flex-grow py-5 bg-slate-900 text-white font-black rounded-2xl shadow-xl hover:bg-slate-800 disabled:opacity-50 transition-all"
              >
                Continue Securely
              </button>
            </div>
          </div>
        );

      case 'details_entry':
        const isWallet = paymentMethod !== 'bank';
        
        return (
          <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
            <div className={`p-6 rounded-3xl ${activeBg} text-white shadow-2xl`}>
              <div className="flex justify-between items-start mb-6">
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
                   {paymentMethod === 'easypaisa' ? <Wallet /> : paymentMethod === 'jazzcash' ? <Smartphone /> : <Landmark />}
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Total Bill</p>
                  <p className="text-2xl font-black">Rs. {advanceFee}</p>
                </div>
              </div>
              <h4 className="text-lg font-black uppercase tracking-widest">{paymentMethod}</h4>
              <p className="text-xs text-white/60 font-medium">Encrypted Checkout Gateway</p>
            </div>

            <div className="space-y-6">
              <div className="group">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{isWallet ? 'Mobile Number' : 'IBAN / Account Number'}</label>
                <input 
                  type="text" 
                  placeholder={isWallet ? '03xx xxxxxxx' : 'PK00 XXXX XXXX'}
                  className="w-full px-6 py-5 rounded-2xl border-2 border-slate-100 focus:border-emerald-500 outline-none text-xl font-black tracking-tight"
                  value={paymentDetails.accountNo}
                  onChange={(e) => setPaymentDetails({...paymentDetails, accountNo: e.target.value})}
                />
              </div>
              <div className="group">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Account Title</label>
                <input 
                  type="text" 
                  placeholder="Receiver's Name"
                  className="w-full px-6 py-5 rounded-2xl border-2 border-slate-100 focus:border-emerald-500 outline-none font-bold"
                  value={paymentDetails.accountTitle}
                  onChange={(e) => setPaymentDetails({...paymentDetails, accountTitle: e.target.value})}
                />
              </div>
            </div>

            <button 
              onClick={handleProcessPaymentRequest}
              disabled={!paymentDetails.accountNo || !paymentDetails.accountTitle}
              className={`w-full py-5 ${activeBg} text-white font-black rounded-2xl shadow-2xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3`}
            >
              <Lock className="w-5 h-5" /> Pay Now Rs. {advanceFee}
            </button>
            <button onClick={() => setStep('method_select')} className="w-full text-slate-400 text-sm font-bold hover:text-slate-900 transition-colors">Select Another Method</button>
          </div>
        );

      case 'awaiting_approval':
        return (
          <div className="py-12 flex flex-col items-center text-center animate-in zoom-in duration-500">
            <div className="relative mb-10 group">
              <div className={`absolute inset-0 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse ${activeBg}`}></div>
              <div className={`w-32 h-32 rounded-full border-4 border-dashed border-t-transparent animate-spin flex items-center justify-center ${paymentMethod === 'easypaisa' ? 'border-emerald-500' : 'border-rose-500'}`}>
                <div className={`w-24 h-24 rounded-full flex items-center justify-center text-white shadow-xl ${activeBg}`}>
                  <BellRing className="w-10 h-10 animate-bounce" />
                </div>
              </div>
            </div>

            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Approve Request</h3>
            <p className="text-slate-500 font-medium max-w-sm mb-8">
              A push notification has been sent to your <span className={`font-black uppercase tracking-widest ${paymentMethod === 'easypaisa' ? 'text-emerald-600' : 'text-rose-600'}`}>{paymentMethod}</span> app on <span className="text-slate-900 font-bold">{paymentDetails.accountNo}</span>.
            </p>

            <div className="w-full space-y-4 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 text-left mb-10">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Instructions</h4>
              <div className="flex items-start gap-4">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0 mt-1 ${activeBg}`}>1</div>
                <p className="text-sm text-slate-600 font-medium">Open the <span className="font-bold">{paymentMethod}</span> app on your mobile phone.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0 mt-1 ${activeBg}`}>2</div>
                <p className="text-sm text-slate-600 font-medium">Find the <span className="font-bold">Pending Approval</span> or Notification in your app.</p>
              </div>
              <div className="flex items-start gap-4">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0 mt-1 ${activeBg}`}>3</div>
                <p className="text-sm text-slate-600 font-medium">Enter your <span className="font-bold">PIN</span> and confirm the payment of <span className="font-bold">Rs. {advanceFee}</span>.</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 w-full">
              <button 
                onClick={() => { setStep('processing'); simulateFinalProcessing(); }}
                className={`w-full py-5 ${activeBg} text-white font-black rounded-2xl shadow-2xl transition-all flex items-center justify-center gap-3 hover:scale-[1.02]`}
              >
                <Fingerprint className="w-6 h-6" /> I have Approved
              </button>
              <button onClick={() => setStep('details_entry')} className="text-slate-400 text-sm font-bold hover:text-slate-900 transition-colors flex items-center justify-center gap-2">
                 <ArrowLeft className="w-4 h-4" /> Wrong Number? Go Back
              </button>
            </div>
          </div>
        );

      case 'processing':
        return (
          <div className="py-24 flex flex-col items-center text-center animate-in fade-in zoom-in duration-1000">
            <div className="relative mb-12">
              <div className="w-32 h-32 border-[6px] border-emerald-50 border-t-emerald-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <ShieldCheck className="w-12 h-12 text-emerald-200" />
              </div>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Securing Your Token</h3>
            <p className="text-slate-400 font-medium max-w-xs mx-auto text-lg leading-relaxed">
              Payment confirmed! We're generating your verified medical token. This takes a moment.
            </p>
            <div className="mt-12 flex gap-3">
              <div className="w-2.5 h-2.5 bg-emerald-600 rounded-full animate-pulse"></div>
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse delay-75"></div>
              <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse delay-150"></div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden">
        {/* Animated Brand Header */}
        <div className="bg-slate-900 p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-60 h-60 bg-emerald-500/20 rounded-full blur-[80px]"></div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center mb-5 backdrop-blur-2xl border border-white/10">
              <Ticket className="w-8 h-8 text-emerald-400" />
            </div>
            <h2 className="text-3xl font-black tracking-tight">Medical Token</h2>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mt-2">{doctor.name}</p>
          </div>
        </div>

        <div className="p-12">
          {renderStepContent()}
        </div>

        <div className="px-12 py-8 bg-slate-50 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">AES-256 Encrypted</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="h-6 w-px bg-slate-200 hidden md:block"></div>
             <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-emerald-100 rounded flex items-center justify-center text-[8px] font-black text-emerald-700">SBP</div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">SBP Compliant</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenCheckout;
