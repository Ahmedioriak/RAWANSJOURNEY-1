'use client';

import React, { useEffect } from 'react';

interface SuccessModalProps {
  orderCode: number;
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ orderCode, onClose }) => {
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, []);

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-[#1a0f08]/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-white luxury-border w-full max-w-lg p-10 text-center shadow-[0_50px_100px_rgba(0,0,0,0.5)] transform animate-in zoom-in-95 duration-500">
        <div className="absolute top-0 left-0 w-full h-1.5 gold-bg"></div>
        <div className="w-24 h-24 rounded-full gold-bg mx-auto flex items-center justify-center mb-8 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-14 w-14 text-[#1a0f08]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 className="serif text-4xl font-bold text-[#1a0f08] mb-4">تم الطلب بنجاح!</h2>
        <div className="bg-[#FAF9F6] p-8 border border-[#D4AF37]/20 mb-8">
          <p className="text-[10px] text-[#1a0f08]/40 uppercase tracking-widest mb-2">رقم مرجع الطلب</p>
          <div className="cinzel text-5xl font-black text-[#1a0f08] tracking-widest">{orderCode}</div>
        </div>
        <button onClick={onClose} className="w-full py-5 bg-[#1a0f08] text-white cinzel font-black tracking-[0.4em] hover:bg-[#D4AF37] hover:text-[#1a0f08] transition-all">العودة للمتجر</button>
      </div>
    </div>
  );
};

export default SuccessModal;
