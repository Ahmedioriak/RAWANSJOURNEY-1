'use client';

import React, { useState, useEffect, useRef } from 'react';
import { CartItem } from '../types';
import { getChefRecommendation } from '../services/geminiService';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onPlaceOrder: (orderData: { customer: { name: string; phone: string; address: string }, proofUrl: string }) => void;
  initialStep?: 1 | 2;
  nextCode: number;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onRemoveItem, 
  onUpdateQuantity, 
  onPlaceOrder,
  initialStep = 1,
  nextCode
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(initialStep as any);
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' });
  const [recommendation, setRecommendation] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [copiedIban, setCopiedIban] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const BENEFIT_PHONE = "38076052";
  const BENEFIT_IBAN = "BH72 BENEFIT 0000 3807 6052";

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep as any);
      setProofUrl('');
    }
  }, [isOpen, initialStep]);

  useEffect(() => {
    if (isOpen && items.length > 0 && !recommendation) {
      getChefRecommendation(items.map(i => i.name))
        .then(res => setRecommendation(res));
    }
    if (items.length === 0) {
      setRecommendation('');
      setStep(1);
    }
  }, [isOpen, items, recommendation]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofUrl(reader.result as string);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCopy = (text: string, type: 'iban' | 'phone') => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(text);
      if (type === 'iban') {
        setCopiedIban(true);
        setTimeout(() => setCopiedIban(false), 3000);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 3000);
      }
    }
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.name || !customer.phone || !customer.address) {
      alert("يرجى إكمال بيانات التوصيل");
      setStep(2);
      return;
    }
    if (!proofUrl) {
      alert("يرجى رفع صورة إثبات الدفع أولاً");
      return;
    }
    onPlaceOrder({ customer, proofUrl });
    // Reset state after order
    setCustomer({ name: '', phone: '', address: '' });
    setProofUrl('');
    setStep(1);
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-[#1a0f08]/80 backdrop-blur-xl z-50 transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed left-0 top-0 h-full w-full max-w-md bg-[#FAF9F6] z-50 shadow-[0_0_100px_rgba(0,0,0,0.5)] transition-transform duration-700 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full relative">
          <div className="absolute top-0 right-0 w-1.5 h-full gold-bg"></div>
          
          <div className="p-10 border-b border-[#D4AF37]/20 flex justify-between items-center bg-white shadow-sm">
            <div>
              <h2 className="cinzel text-2xl font-black tracking-widest text-[#1a0f08]">
                {step === 3 ? "الدفع والتحويل" : step === 2 ? "بيانات التوصيل" : "الحقيبة"}
              </h2>
            </div>
            <button onClick={onClose} className="w-12 h-12 flex items-center justify-center hover:bg-[#1a0f08] hover:text-white rounded-full transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-10 space-y-12">
            {items.length === 0 ? (
              <p className="text-center text-[#1a0f08]/40 cinzel tracking-widest">حقيبتك فارغة حالياً</p>
            ) : step === 1 ? (
              <div className="space-y-8 animate-in fade-in">
                {items.map(item => (
                  <div key={item.id} className="flex items-center space-x-reverse space-x-6 bg-white p-5 luxury-border">
                    <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover" />
                    <div className="flex-grow">
                      <h4 className="serif font-black text-xl">{item.name}</h4>
                      <p className="cinzel text-xs text-[#D4AF37] font-black">{item.price.toFixed(3)} BHD</p>
                      <div className="flex items-center space-x-reverse space-x-4 mt-4">
                        <div className="flex items-center border border-[#D4AF37]/20">
                          <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-2"> - </button>
                          <span className="px-4 font-bold">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-2"> + </button>
                        </div>
                        <button onClick={() => onRemoveItem(item.id)} className="mr-auto text-[9px] font-black opacity-30">إزالة</button>
                      </div>
                    </div>
                  </div>
                ))}
                {recommendation && <div className="p-8 bg-[#1a0f08] text-white/90 text-xs italic luxury-border">{recommendation}</div>}
              </div>
            ) : step === 2 ? (
              <div className="space-y-10 animate-in fade-in">
                <input required value={customer.name} onChange={e=>setCustomer({...customer, name:e.target.value})} placeholder="الاسم الكامل" className="w-full bg-transparent border-b-2 border-[#1a0f08]/10 py-4 focus:border-[#D4AF37] outline-none" />
                <input required value={customer.phone} onChange={e=>setCustomer({...customer, phone:e.target.value})} placeholder="رقم الجوال" className="w-full bg-transparent border-b-2 border-[#1a0f08]/10 py-4 focus:border-[#D4AF37] outline-none" />
                <textarea required value={customer.address} onChange={e=>setCustomer({...customer, address:e.target.value})} placeholder="العنوان" className="w-full bg-[#FAF9F6] p-6 outline-none" />
              </div>
            ) : (
              <div className="space-y-10 animate-in fade-in">
                {/* Order Reference Box */}
                <div className="bg-[#1a0f08] p-8 text-center luxury-border shadow-xl">
                  <span className="text-[10px] text-[#D4AF37] font-black uppercase tracking-[0.3em] block mb-3">رقم المرجع الخاص بطلبك</span>
                  <div className="cinzel text-5xl font-black text-white tracking-widest">{nextCode}</div>
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <p className="text-[#D4AF37] text-[11px] font-bold leading-relaxed">
                       ⚠️ ملاحظة هامة: يرجى كتابة الرقم <span className="underline">({nextCode})</span> في وصف المعاملة داخل تطبيق بنفت لضمان تأكيد طلبك بسرعة.
                    </p>
                  </div>
                </div>

                <div className="p-8 bg-white border-2 border-[#D4AF37] space-y-6">
                  <h3 className="serif text-xl font-bold text-center border-b border-[#D4AF37]/20 pb-4">BenefitPay</h3>
                  
                  <div className="space-y-4 text-sm bg-[#FAF9F6] p-6 luxury-border">
                    <p className="font-bold text-[#1a0f08] mb-2 text-xs">طريقة الدفع:</p>
                    <p className="text-[#1a0f08]/70 leading-relaxed text-[11px]">
                      تقدر تدخل تطبيق بنفت وتختار <span className="font-bold text-[#1a0f08]">إرسال أموال</span>، ثم تختار خدمة <span className="font-bold text-[#1a0f08]">فوري+</span>. من الخيارات في الأعلى، يمكنك اختيار <span className="font-bold text-[#1a0f08]">رقم الحساب البنكي</span> (الآيبان) أو <span className="font-bold text-[#1a0f08]">رقم الهاتف</span> للتحويل.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-[#FAF9F6] p-6 text-center luxury-border group relative">
                      <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] block mb-2">رقم الهاتف</span>
                      <span className="font-mono text-xl font-black text-[#1a0f08]">{BENEFIT_PHONE}</span>
                      <button onClick={() => handleCopy(BENEFIT_PHONE, 'phone')} className="w-full py-3 mt-4 gold-bg font-black text-[10px] uppercase tracking-widest hover:opacity-90 transition-all">
                        {copiedPhone ? "تم النسخ ✓" : "نسخ الرقم"}
                      </button>
                    </div>

                    <div className="bg-[#FAF9F6] p-6 text-center luxury-border border-[#D4AF37]/40">
                      <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] block mb-2">رقم الآيبان (IBAN)</span>
                      <span className="font-mono text-[11px] font-bold text-[#1a0f08] block break-all text-center">{BENEFIT_IBAN}</span>
                      <button onClick={() => handleCopy(BENEFIT_IBAN, 'iban')} className="w-full py-3 mt-4 border border-[#D4AF37] text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest hover:bg-[#D4AF37] hover:text-white transition-all">
                        {copiedIban ? "تم النسخ ✓" : "نسخ الآيبان"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-center text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.2em]">يجب رفع إثبات الدفع لتفعيل إتمام الطلب</p>
                  <div 
                    onClick={() => fileInputRef.current?.click()} 
                    className="h-48 border-2 border-dashed border-[#D4AF37]/30 flex flex-col items-center justify-center cursor-pointer bg-white group hover:border-[#D4AF37] transition-all overflow-hidden"
                  >
                    {proofUrl ? (
                      <div className="w-full h-full relative">
                        <img src={proofUrl} className="w-full h-full object-cover" alt="Proof" />
                        <div className="absolute inset-0 bg-[#1a0f08]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest">تغيير الصورة</span>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-8">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto text-[#D4AF37]/40 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-[10px] font-bold text-[#1a0f08]/40 uppercase tracking-widest leading-relaxed">اضغط لرفع لقطة شاشة <br/> إثبات التحويل بنجاح</span>
                      </div>
                    )}
                  </div>
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
                </div>
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="p-10 bg-white border-t border-[#D4AF37]/10 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
              <div className="flex justify-between items-center mb-10">
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#D4AF37] font-black uppercase tracking-widest mb-1">المجموع النهائي</span>
                  <span className="cinzel text-4xl font-black text-[#1a0f08]">{total.toFixed(3)} <span className="text-sm">BHD</span></span>
                </div>
              </div>

              {/* Steps navigation logic */}
              {step < 3 ? (
                <button 
                  onClick={() => setStep(step + 1 as any)} 
                  className="w-full py-7 bg-[#1a0f08] text-white cinzel font-black uppercase tracking-[0.3em] transition-all hover:bg-[#D4AF37] hover:text-[#1a0f08]"
                >
                  المتابعة للخطوة التالية
                </button>
              ) : proofUrl ? (
                <button 
                  onClick={handleFinalSubmit} 
                  disabled={isUploading}
                  className="w-full py-7 bg-green-600 text-white cinzel font-black uppercase tracking-[0.3em] transition-all hover:bg-[#1a0f08] animate-in zoom-in-95"
                >
                  {isUploading ? "جاري الرفع..." : "إتمام الطلب الملكي ✅"}
                </button>
              ) : (
                <div className="bg-[#FAF9F6] p-5 border border-dashed border-[#D4AF37] rounded-lg text-center">
                   <p className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest leading-relaxed">
                     بانتظار رفع إثبات الدفع <br/> ليظهر زر تأكيد الطلب
                   </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;