
import React, { useState, useEffect } from 'react';
import { User, UserRole, Clinic, Doctor, TokenRecord, TokenStatus } from './types';
import { MOCK_CLINICS, MOCK_DOCTORS, MOCK_USERS } from './mockData';
import PublicNavbar from './components/PublicNavbar';
import PatientHome from './pages/PatientHome';
import ClinicDetail from './pages/ClinicDetail';
import TokenCheckout from './pages/TokenCheckout';
import MyTokens from './pages/MyTokens';
import ClinicAdminDashboard from './pages/ClinicAdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import Login from './pages/Login';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [patientTokens, setPatientTokens] = useState<TokenRecord[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('medtoken_patient_tokens');
    if (saved) setPatientTokens(JSON.parse(saved));
  }, []);

  const handleBookToken = (token: TokenRecord) => {
    const updated = [...patientTokens, token];
    setPatientTokens(updated);
    localStorage.setItem('medtoken_patient_tokens', JSON.stringify(updated));
    setActiveTab('my-tokens');
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.role === UserRole.CLINIC_ADMIN) setActiveTab('clinic-admin');
    else if (user.role === UserRole.DOCTOR) setActiveTab('doctor-panel');
    else if (user.role === UserRole.SUPER_ADMIN) setActiveTab('super-admin');
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveTab('home');
  };

  const renderContent = () => {
    if (activeTab === 'login') return <Login onLogin={handleLogin} />;
    
    // Static Pages
    if (activeTab === 'about') return <About />;
    if (activeTab === 'pricing') return <Pricing />;
    if (activeTab === 'contact') return <Contact />;

    // Role-based Dashboards
    if (currentUser?.role === UserRole.CLINIC_ADMIN && activeTab === 'clinic-admin') 
      return <ClinicAdminDashboard user={currentUser} onLogout={logout} />;
    
    if (currentUser?.role === UserRole.DOCTOR && activeTab === 'doctor-panel') 
      return <DoctorDashboard user={currentUser} onLogout={logout} />;
    
    if (currentUser?.role === UserRole.SUPER_ADMIN && activeTab === 'super-admin') 
      return <SuperAdminDashboard user={currentUser} onLogout={logout} />;

    // Patient Pages
    switch (activeTab) {
      case 'home':
        return <PatientHome 
          onSelectClinic={(c) => { setSelectedClinic(c); setActiveTab('clinic-detail'); }} 
        />;
      case 'clinic-detail':
        return selectedClinic ? (
          <ClinicDetail 
            clinic={selectedClinic} 
            doctors={MOCK_DOCTORS.filter(d => d.clinicId === selectedClinic.id)}
            onSelectDoctor={(d) => { setSelectedDoctor(d); setActiveTab('checkout'); }}
            onBack={() => setActiveTab('home')}
          />
        ) : null;
      case 'checkout':
        return selectedDoctor && selectedClinic ? (
          <TokenCheckout 
            doctor={selectedDoctor} 
            clinic={selectedClinic}
            onConfirm={handleBookToken}
            onCancel={() => setActiveTab('clinic-detail')}
          />
        ) : null;
      case 'my-tokens':
        return <MyTokens tokens={patientTokens} />;
      default:
        return <PatientHome onSelectClinic={(c) => { setSelectedClinic(c); setActiveTab('clinic-detail'); }} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      <PublicNavbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentUser={currentUser}
        onLogout={logout}
      />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <footer className="bg-slate-900 text-white py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-600 p-2 rounded-xl">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>
              </div>
              <span className="text-2xl font-black">GB<span className="text-cyan-400"> Clinics HUB</span></span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8">
              Digitizing healthcare access across Pakistan. Join thousands of patients and hundreds of clinics in the modern medical revolution.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-indigo-400">Platform</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('home')}>Find Clinics</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('about')}>About Us</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('pricing')}>Pricing</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('contact')}>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-indigo-400">Legal</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms of Service</li>
              <li className="hover:text-white cursor-pointer">Refund Policy</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-12 mt-12 border-t border-white/5 text-center text-slate-500 text-xs tracking-widest uppercase font-bold">
          &copy; 2026 GB  Clinics HUB  Gilgit baltistan. All Rights Reserved. <span className='font-bold'>Design by</span> <span className="text-cyan-400 font-bold">ASif Ali</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
