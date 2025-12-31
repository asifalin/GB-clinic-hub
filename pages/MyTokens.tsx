
import React from 'react';
import { TokenRecord, TokenStatus } from '../types';
import { MOCK_CLINICS, MOCK_DOCTORS } from '../mockData';
import { Clock, CheckCircle2, Share2, MapPin, Phone } from 'lucide-react';

interface Props {
  tokens: TokenRecord[];
}

const MyTokens: React.FC<Props> = ({ tokens }) => {
  if (tokens.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Ticket className="w-12 h-12 text-blue-300" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">No Tokens Found</h2>
        <p className="text-gray-500 mb-8">You haven't booked any doctor appointments yet.</p>
        <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all">
          Book Your First Token
        </button>
      </div>
    );
  }

  const sortedTokens = [...tokens].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Tokens</h1>
      
      <div className="space-y-6">
        {sortedTokens.map(token => {
          const doctor = MOCK_DOCTORS.find(d => d.id === token.doctorId);
          const clinic = MOCK_CLINICS.find(c => c.id === token.clinicId);
          const statusColors = {
            [TokenStatus.WAITING]: 'bg-yellow-50 text-yellow-700 border-yellow-200',
            [TokenStatus.CALLING]: 'bg-green-50 text-green-700 border-green-200 animate-pulse',
            [TokenStatus.COMPLETED]: 'bg-gray-50 text-gray-500 border-gray-200',
            [TokenStatus.SKIPPED]: 'bg-red-50 text-red-700 border-red-200'
          };

          return (
            <div key={token.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row">
              {/* Token Display Area */}
              <div className="bg-blue-600 text-white p-8 md:w-48 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold uppercase tracking-[0.2em] mb-1 opacity-80">Token No.</span>
                <span className="text-6xl font-black">#{token.tokenNumber}</span>
                <div className="mt-4 px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold uppercase">
                  Confirmed
                </div>
              </div>

              {/* Info Area */}
              <div className="p-8 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{doctor?.name}</h3>
                    <p className="text-blue-600 font-medium">{doctor?.specialization}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-lg border text-xs font-bold uppercase tracking-wider ${statusColors[token.status]}`}>
                    {token.status}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center text-gray-500 text-sm">
                    <MapPin className="w-4 h-4 mr-2 text-blue-500" /> {clinic?.name}
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock className="w-4 h-4 mr-2 text-blue-500" /> {new Date(token.timestamp).toLocaleDateString()}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase">Advance Paid</p>
                      <p className="text-lg font-bold text-gray-900">Rs. {token.paidAdvance}</p>
                    </div>
                  </div>
                  
                  {token.status === TokenStatus.WAITING && (
                    <div className="text-right">
                      <p className="text-xs text-gray-400 font-bold uppercase">People ahead</p>
                      <p className="text-lg font-bold text-blue-600">
                        {doctor ? Math.max(0, token.tokenNumber - doctor.currentToken) : '-'}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex gap-3">
                  <button className="flex-1 py-3 px-4 border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" /> Contact Clinic
                  </button>
                  <button className="flex-1 py-3 px-4 bg-blue-50 text-blue-600 font-bold rounded-xl hover:bg-blue-100 transition-all flex items-center justify-center gap-2">
                    <Share2 className="w-4 h-4" /> Share Token
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Ticket = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>
);

export default MyTokens;
