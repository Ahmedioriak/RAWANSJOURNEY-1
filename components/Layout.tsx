'use client';

import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'home' | 'admin';
  setActiveTab: (tab: 'home' | 'admin') => void;
  cartCount: number;
  toggleCart: () => void;
  isAdmin: boolean;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, cartCount, toggleCart, isAdmin, onLogout }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="h-1 gold-bg w-full"></div>
      
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40 px-6 py-5 border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-reverse space-x-12">
            <div className="flex flex-col items-center cursor-pointer group" onClick={() => setActiveTab('home')}>
              <h1 className="cinzel text-3xl font-black tracking-[0.2em] text-[#1a0f08] group-hover:text-[#D4AF37] transition-colors uppercase">
                RAWANS<span className="text-[#D4AF37]">JOURNEY</span>
              </h1>
              <div className="h-0.5 w-full bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>

            <nav className="hidden lg:flex space-x-reverse space-x-10">
              <button 
                onClick={() => setActiveTab('home')}
                className={`text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'home' ? 'text-[#D4AF37]' : 'text-[#1a0f08]/60 hover:text-[#1a0f08]'}`}
              >
                المتجر الإلكتروني
              </button>
              {isAdmin && (
                <button 
                  onClick={() => setActiveTab('admin')}
                  className={`text-xs uppercase tracking-widest font-bold transition-all ${activeTab === 'admin' ? 'text-[#D4AF37]' : 'text-[#1a0f08]/60 hover:text-[#1a0f08]'}`}
                >
                  بوابة الإدارة
                </button>
              )}
            </nav>
          </div>

          <div className="flex items-center space-x-reverse space-x-6">
            <button 
              onClick={toggleCart}
              className="group relative flex items-center space-x-reverse space-x-3 bg-[#1a0f08] text-white px-5 py-2.5 rounded-full overflow-hidden transition-all hover:pr-8"
            >
              <div className="absolute inset-0 gold-bg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10 text-xs font-bold tracking-widest group-hover:text-[#1a0f08]">حقيبة التسوق</span>
              <div className="relative z-10 bg-white/10 p-1 rounded-full group-hover:bg-[#1a0f08]/10 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:text-[#1a0f08]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={onLogout}
              className="text-[#1a0f08]/40 hover:text-[#1a0f08] transition-colors"
              title="تسجيل الخروج"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-[#1a0f08] text-[#FAF9F6]/40 py-20 px-6 mt-20 relative">
        <div className="absolute top-0 left-0 w-full h-1 gold-bg opacity-30"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="cinzel text-2xl font-bold text-white mb-6 tracking-widest uppercase">
              RAWANS<span className="text-[#D4AF37]">JOURNEY</span>
            </h2>
            <p className="text-sm leading-relaxed text-center md:text-right max-w-xs">نحن نعيد تعريف مفهوم الحلويات الفاخرة، حيث تلتقي أجود المكونات العالمية بالذهب الصافي.</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold mb-8">روابط سريعة</h3>
            <ul className="space-y-4 text-center text-xs font-bold uppercase tracking-widest">
              <li className="hover:text-white cursor-pointer transition-colors">من نحن</li>
              <li className="hover:text-white cursor-pointer transition-colors">الأسئلة الشائعة</li>
              <li className="hover:text-white cursor-pointer transition-colors">سياسة الخصوصية</li>
            </ul>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-[#D4AF37] uppercase tracking-[0.3em] text-xs font-bold mb-8">اتصل بنا</h3>
            <div className="flex space-x-reverse space-x-6">
               <a href="#" className="hover:text-[#D4AF37] transition-colors">INSTAGRAM</a>
               <a href="#" className="hover:text-[#D4AF37] transition-colors">TIKTOK</a>
            </div>
            <p className="mt-8 text-[10px] tracking-widest uppercase">&copy; {new Date().getFullYear()} RAWANSJOURNEY EXQUISITE</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;