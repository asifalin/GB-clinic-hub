
import React from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../mockData';
import { ShieldCheck, LogIn } from 'lucide-react';

interface Props {
  onLogin: (user: User) => void;
}

const Login: React.FC<Props> = ({ onLogin }) => {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100">
        <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-blue-200">
          <ShieldCheck className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-black text-gray-900 mb-2">Internal Portal</h1>
        <p className="text-gray-500 mb-10">Select an account to continue (Simulation)</p>
        
        <div className="space-y-4">
          {MOCK_USERS.map(user => (
            <button
              key={user.id}
              onClick={() => onLogin(user)}
              className="w-full flex items-center gap-4 p-4 rounded-2xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                <img src={`https://i.pravatar.cc/100?u=${user.id}`} alt={user.name} />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{user.name}</p>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">{user.role.replace('_', ' ')}</p>
              </div>
              <LogIn className="w-5 h-5 ml-auto text-gray-300 group-hover:text-blue-600" />
            </button>
          ))}
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-100">
          <p className="text-xs text-gray-400">Secure access powered by Google OAuth 2.0</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
