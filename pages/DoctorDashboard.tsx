
import React, { useState } from 'react';
import { User, TokenStatus, TokenRecord } from '../types';
import { MOCK_DOCTORS } from '../mockData';
import { Play, SkipForward, CheckCircle, Clock, Users, LogOut, Ticket, Phone } from 'lucide-react';

interface Props {
  user: User;
  onLogout: () => void;
}

const DoctorDashboard: React.FC<Props> = ({ user, onLogout }) => {
  const doctor = MOCK_DOCTORS.find(d => d.id === user.doctorId);
  const [currentToken, setCurrentToken] = useState(doctor?.currentToken || 0);
  
  // Dummy queue
  const queue: TokenRecord[] = [
    { id: 't1', tokenNumber: currentToken + 1, patientName: 'John Doe', patientPhone: '9876543210', doctorId: doctor?.id || '', clinicId: doctor?.clinicId || '', status: TokenStatus.WAITING, timestamp: Date.now(), paidAdvance: 400 },
    { id: 't2', tokenNumber: currentToken + 2, patientName: 'Jane Smith', patientPhone: '9876543211', doctorId: doctor?.id || '', clinicId: doctor?.clinicId || '', status: TokenStatus.WAITING, timestamp: Date.now(), paidAdvance: 400 },
    { id: 't3', tokenNumber: currentToken + 3, patientName: 'Bob Williams', patientPhone: '9876543212', doctorId: doctor?.id || '', clinicId: doctor?.clinicId || '', status: TokenStatus.WAITING, timestamp: Date.now(), paidAdvance: 400 },
  ];

  const callNext = () => setCurrentToken(prev => prev + 1);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="flex items-center gap-6">
            <img src={doctor?.photo} alt={doctor?.name} className="w-20 h-20 rounded-3xl object-cover shadow-xl border-4 border-white" />
            <div>
              <h1 className="text-3xl font-black text-gray-900">{doctor?.name}</h1>
              <p className="text-blue-600 font-bold">{doctor?.specialization}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-xl font-bold flex items-center gap-2 shadow-sm hover:bg-gray-50 transition-all">
              <Clock className="w-5 h-5" /> Schedule
            </button>
            <button 
              onClick={onLogout}
              className="px-5 py-2.5 bg-red-50 text-red-600 rounded-xl font-bold flex items-center gap-2 hover:bg-red-100 transition-all"
            >
              <LogOut className="w-5 h-5" /> Logout
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Controls */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-2xl text-center">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Now Serving Token</p>
              <h2 className="text-[10rem] font-black leading-none text-blue-600 select-none">#{currentToken}</h2>
              
              <div className="flex flex-wrap justify-center gap-4 mt-12">
                <button 
                  onClick={callNext}
                  className="flex items-center gap-3 px-10 py-5 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:scale-105 transition-all"
                >
                  <Play className="w-6 h-6 fill-current" /> Call Next
                </button>
                <button className="flex items-center gap-3 px-8 py-5 bg-white border-2 border-gray-100 text-gray-500 rounded-3xl font-bold text-lg hover:bg-gray-50 transition-all">
                  <SkipForward className="w-6 h-6" /> Skip
                </button>
                <button className="flex items-center gap-3 px-8 py-5 bg-green-50 text-green-600 rounded-3xl font-bold text-lg hover:bg-green-100 transition-all">
                  <CheckCircle className="w-6 h-6" /> Done
                </button>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" /> Patient Queue
              </h3>
              <div className="space-y-4">
                {queue.map(patient => (
                  <div key={patient.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-blue-200 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-600 text-white flex items-center justify-center rounded-xl font-black text-lg">
                        #{patient.tokenNumber}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{patient.patientName}</p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {patient.patientPhone}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">PAID</span>
                      <button className="p-2 text-gray-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-5 h-5 fill-current" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[2.5rem] text-white shadow-xl">
              <h4 className="text-lg font-bold mb-6">Today's Performance</h4>
              <div className="space-y-6">
                <div>
                  <p className="text-blue-100 text-sm mb-1 uppercase tracking-wider font-bold">Patients Seen</p>
                  <p className="text-4xl font-black">{doctor?.currentToken || 0}</p>
                </div>
                <div>
                  <p className="text-blue-100 text-sm mb-1 uppercase tracking-wider font-bold">Total Tokens</p>
                  <p className="text-4xl font-black">{doctor?.lastToken || 0}</p>
                </div>
                <div>
                  <p className="text-blue-100 text-sm mb-1 uppercase tracking-wider font-bold">Est. Earnings</p>
                  <p className="text-4xl font-black">Rs. {(doctor?.currentToken || 0) * (doctor?.fee || 0)}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-4">Patient History</h4>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                      <Ticket className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">Token #{currentToken - i}</p>
                      <p className="text-[10px] text-gray-500 uppercase">Completed 20m ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
