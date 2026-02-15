'use client';

import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (email: string, pass: string) => void;
  onSkip: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onSkip }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegisterView, setIsRegisterView] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#1a0f08]">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1543208135-63234c982154?q=80&w=1600" 
          className="w-full h-full object-cover scale-110" 
          alt=""
        />
        <div className="absolute inset-0 bg-[#1a0f08]/80 backdrop-blur-sm"></div>
      </div>
      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-white/95 luxury-border p-10 shadow-[0_30px_100px_rgba(0,0,0,0.5)] flex flex-col items-center">
          <div className="mb-10 text-center">
            <h1 className="cinzel text-3xl font-black tracking-[0.3em] text-[#1a0f08] mb-2 uppercase">
              RAWANS<span className="text-[#D4AF37]">JOURNEY</span>
            </h1>
            <p className="text-[10px] text-[#D4AF37] uppercase tracking-[0.4em] font-bold">The Luxury Experience</p>
          </div>
          <form onSubmit={handleSubmit} className="w-full space-y-8">
            <div className="space-y-6">
              <input required type="text" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email or ID" className="w-full bg-transparent border-b border-[#1a0f08]/10 py-3 text-sm focus:border-[#D4AF37] outline-none" />
              <input required type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full bg-transparent border-b border-[#1a0f08]/10 py-3 text-sm focus:border-[#D4AF37] outline-none" />
            </div>
            <div className="space-y-4 pt-4">
              <button type="submit" className="w-full py-5 gold-bg text-[#1a0f08] cinzel font-black tracking-[0.4em] hover:bg-[#1a0f08] hover:text-white transition-all shadow-xl">SIGN IN</button>
              <button type="button" onClick={onSkip} className="w-full py-4 border border-[#1a0f08]/10 text-[#1a0f08]/40 cinzel font-bold text-[10px] tracking-[0.3em] hover:text-[#1a0f08] uppercase">Skip to Boutique</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;