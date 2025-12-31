
import React from 'react';
import { Clinic, Doctor } from '../types';
import { ArrowLeft, MapPin, Clock, Phone, Mail, Award, Users, Ticket, CheckCircle2 } from 'lucide-react';

interface Props {
  clinic: Clinic;
  doctors: Doctor[];
  onSelectDoctor: (doctor: Doctor) => void;
  onBack: () => void;
}

const ClinicDetail: React.FC<Props> = ({ clinic, doctors, onSelectDoctor, onBack }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-600 hover:text-blue-600 mb-6 transition-colors font-medium"
      >
        <ArrowLeft className="w-5 h-5 mr-2" /> Back to Clinics
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Clinic Header Info */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <img src={clinic.logo} alt={clinic.name} className="w-full h-48 object-cover rounded-xl mb-6 shadow-sm" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{clinic.name}</h1>
            <div className="space-y-4 text-gray-600">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-blue-600 shrink-0" />
                <span className="text-sm">{clinic.address}, {clinic.city}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-3 text-blue-600 shrink-0" />
                <span className="text-sm">{clinic.timing}</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-blue-600 shrink-0" />
                <span className="text-sm">+92 300 1234567</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-blue-600 shrink-0" />
                <span className="text-sm">contact@{clinic.name.toLowerCase().replace(/\s/g, '')}.com.pk</span>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-50">
              <div className="bg-blue-50 p-4 rounded-xl">
                <h4 className="font-bold text-blue-900 mb-1 text-sm">Why Book Here?</h4>
                <ul className="text-xs text-blue-700 space-y-2">
                  <li className="flex items-center"><CheckCircle2 className="w-3 h-3 mr-2" /> Verified Professionals</li>
                  <li className="flex items-center"><CheckCircle2 className="w-3 h-3 mr-2" /> Live Queue Tracking</li>
                  <li className="flex items-center"><CheckCircle2 className="w-3 h-3 mr-2" /> Hygiene First Policy</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Doctors List */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Specialists</h2>
          <div className="grid grid-cols-1 gap-6">
            {doctors.map(doctor => (
              <div key={doctor.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:border-blue-200 transition-all p-5">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-32 h-32 shrink-0">
                    <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover rounded-xl shadow-sm" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                        <p className="text-blue-600 font-medium text-sm">{doctor.specialization}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-gray-900">Rs. {doctor.fee}</span>
                        <p className="text-xs text-gray-400">Consultation Fee</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="flex items-center text-gray-500 text-sm bg-gray-50 px-3 py-1 rounded-full">
                        <Award className="w-4 h-4 mr-2 text-blue-500" /> {doctor.experience} Years Exp.
                      </div>
                      <div className="flex items-center text-gray-500 text-sm bg-gray-50 px-3 py-1 rounded-full">
                        <Users className="w-4 h-4 mr-2 text-blue-500" /> 1k+ Patients
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-4 pt-4 border-t border-gray-50">
                      <div className="flex-1 flex gap-6">
                        <div className="text-center">
                          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Current Token</p>
                          <p className="text-xl font-bold text-blue-600">{doctor.currentToken}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Next Available</p>
                          <p className="text-xl font-bold text-gray-700">{doctor.lastToken + 1}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => onSelectDoctor(doctor)}
                        className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700 hover:scale-105 transition-all flex items-center justify-center gap-2"
                      >
                        <Ticket className="w-5 h-5" /> Get Token
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClinicDetail;
