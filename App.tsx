
'use client';

import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import AdminDashboard from './components/AdminDashboard';
import LoginPage from './components/LoginPage';
import SuccessModal from './components/SuccessModal';
import { Product, CartItem, Order, OrderStatus, HeroContent, SiteTheme } from './types';
import { INITIAL_PRODUCTS } from './constants';

const DEFAULT_HERO: HeroContent = {
  title: "RAWANSJOURNEY",
  subtitle: "نقدم لك تجربة براونيز لا تُنسى، محضرة يدوياً بأجود أنواع الشوكولاتة العالمية والذهب الخالص.",
  imageUrl: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=1200"
};

const DEFAULT_THEME: SiteTheme = {
  primary: "#D4AF37",
  secondary: "#1a0f08"
};

export default function App() {
  const [currentView, setCurrentView] = useState<'auth' | 'home' | 'admin'>('auth');
  const [isAdmin, setIsAdmin] = useState(false);
  
  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window === 'undefined') return INITIAL_PRODUCTS;
    try {
      const saved = localStorage.getItem('products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [heroContent, setHeroContent] = useState<HeroContent>(() => {
    if (typeof window === 'undefined') return DEFAULT_HERO;
    try {
      const saved = localStorage.getItem('heroContent');
      return saved ? JSON.parse(saved) : DEFAULT_HERO;
    } catch {
      return DEFAULT_HERO;
    }
  });

  const [siteTheme, setSiteTheme] = useState<SiteTheme>(() => {
    if (typeof window === 'undefined') return DEFAULT_THEME;
    try {
      const saved = localStorage.getItem('siteTheme');
      return saved ? JSON.parse(saved) : DEFAULT_THEME;
    } catch {
      return DEFAULT_THEME;
    }
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem('orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [lastCode, setLastCode] = useState<number>(() => {
    if (typeof window === 'undefined') return 11999;
    try {
      const saved = localStorage.getItem('lastOrderCode');
      const val = saved ? parseInt(saved) : 11999;
      return isNaN(val) ? 11999 : val;
    } catch {
      return 11999;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartStep, setCartStep] = useState<1 | 2 | 3>(1);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'info' | 'error'} | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState<{ isOpen: boolean; orderCode: number }>({ isOpen: false, orderCode: 0 });

  // Apply Theme to CSS Variables
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.style.setProperty('--gold', siteTheme.primary);
      root.style.setProperty('--deep-choco', siteTheme.secondary);
    }
    localStorage.setItem('siteTheme', JSON.stringify(siteTheme));
  }, [siteTheme]);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('heroContent', JSON.stringify(heroContent));
  }, [heroContent]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('lastOrderCode', lastCode.toString());
  }, [orders, lastCode]);

  const showNotification = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleLogin = (email: string, pass: string) => {
    if (email === '1' && pass === '1') {
      setIsAdmin(true);
      setCurrentView('home');
      showNotification('مرحباً بك في نظام الإدارة الملكي', 'info');
    } else {
      setIsAdmin(false);
      setCurrentView('home');
      showNotification('تم تسجيل الدخول كعميل مميز');
    }
  };

  const handleSkip = () => {
    setIsAdmin(false);
    setCurrentView('home');
    showNotification('تصفح ممتع لبوتيك rawansjourney');
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setCurrentView('auth');
    showNotification('تم تسجيل الخروج بنجاح', 'info');
  };

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartStep(1);
    setIsCartOpen(true);
  };

  const handleQuickOrder = (product: Product) => {
    setCart([{ ...product, quantity: 1 }]);
    setCartStep(2);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handlePlaceOrder = (orderData: { customer: { name: string; phone: string; address: string }, proofUrl: string }) => {
    const nextCode = lastCode + 1;
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      orderCode: nextCode,
      customerName: orderData.customer.name,
      phone: orderData.customer.phone,
      address: orderData.customer.address,
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: OrderStatus.PENDING,
      timestamp: Date.now(),
      paymentProofUrl: orderData.proofUrl
    };

    setOrders(prev => [newOrder, ...prev]);
    setLastCode(nextCode);
    setCart([]);
    setIsCartOpen(false);
    setCartStep(1);
    
    setTimeout(() => {
      setCurrentView('home');
      setShowSuccessModal({ isOpen: true, orderCode: nextCode });
    }, 100);
  };

  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9).toUpperCase();
    const newProduct = { ...product, id };
    setProducts(prev => [newProduct, ...prev]);
    showNotification('تم إضافة القطعة الفنية الجديدة بنجاح', 'success');
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    showNotification('تم تحديث بيانات المنتج بنجاح', 'info');
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showNotification('تم حذف المنتج نهائياً', 'info');
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    showNotification(`تم تحديث حالة الطلب إلى: ${status}`, 'info');
  };

  if (currentView === 'auth') {
    return <LoginPage onLogin={handleLogin} onSkip={handleSkip} />;
  }

  return (
    <Layout 
      activeTab={currentView === 'admin' ? 'admin' : 'home'} 
      setActiveTab={(tab) => {
        if (tab === 'admin' && !isAdmin) {
          showNotification('هذه المنطقة مخصصة للإدارة الملكية فقط', 'error');
          setCurrentView('auth');
        } else {
          setCurrentView(tab);
        }
      }} 
      cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)}
      toggleCart={() => { setIsCartOpen(!isCartOpen); setCartStep(1); }}
      isAdmin={isAdmin}
      onLogout={handleLogout}
    >
      {notification && (
        <div 
          style={{ borderColor: siteTheme.primary }}
          className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] px-8 py-4 border shadow-2xl flex items-center bg-white/95 backdrop-blur-md"
        >
          <div style={{ backgroundColor: siteTheme.primary }} className="w-2 h-2 rounded-full ml-3 animate-pulse"></div>
          <span className="text-[12px] font-black uppercase tracking-[0.2em]">{notification.message}</span>
        </div>
      )}

      {showSuccessModal.isOpen && (
        <SuccessModal 
          orderCode={showSuccessModal.orderCode} 
          onClose={() => setShowSuccessModal({ isOpen: false, orderCode: 0 })} 
        />
      )}

      {currentView === 'home' ? (
        <div className="animate-in fade-in duration-1000">
          <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 overflow-hidden bg-[var(--deep-choco)]">
             <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="text-right space-y-8">
                   <span style={{ color: siteTheme.primary }} className="cinzel font-black tracking-[0.6em] text-[10px] uppercase block">THE ART OF BROWNIES</span>
                   <h2 className="serif text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight uppercase">
                      {heroContent.title}
                   </h2>
                   <div className="w-24 h-[1px] gold-bg mb-10"></div>
                   <p className="text-[#FAF9F6]/60 text-lg leading-loose uppercase tracking-[0.2em] font-light max-w-lg">
                      {heroContent.subtitle}
                   </p>
                   <button 
                      onClick={() => document.getElementById('boutique-section')?.scrollIntoView({ behavior: 'smooth' })}
                      style={{ backgroundColor: 'white', color: siteTheme.secondary }}
                      className="px-12 py-5 cinzel font-black tracking-[0.3em] hover:bg-[var(--gold)] hover:text-white transition-all shadow-2xl"
                   >
                      تصفح المجموعة
                   </button>
                </div>

                <div className="relative">
                   <div className="relative aspect-[4/5] w-full max-w-[500px] mx-auto overflow-hidden luxury-border bg-white p-2">
                      <img 
                        src={heroContent.imageUrl} 
                        className="w-full h-full object-cover transition-all duration-1000" 
                        alt="Masterpiece"
                      />
                   </div>
                </div>
             </div>
          </section>

          <section id="boutique-section" className="max-w-7xl mx-auto py-32 px-6">
             <div className="text-center mb-24">
                <span style={{ color: siteTheme.primary }} className="cinzel text-xs font-black tracking-[0.5em] mb-4 block">EXQUISITE CATALOGUE</span>
                <h3 className="serif text-5xl font-bold mb-6 text-[var(--deep-choco)]">المجموعة الحصرية</h3>
                <div className="h-0.5 w-12 gold-bg mx-auto"></div>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">
                {products.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={handleAddToCart}
                    onQuickOrder={handleQuickOrder}
                  />
                ))}
             </div>
          </section>
        </div>
      ) : (
        <AdminDashboard 
          products={products}
          orders={orders}
          heroContent={heroContent}
          siteTheme={siteTheme}
          onUpdateTheme={setSiteTheme}
          onUpdateHero={setHeroContent}
          onUpdateProduct={handleUpdateProduct}
          onAddProduct={handleAddProduct}
          onDeleteProduct={handleDeleteProduct}
          onUpdateOrderStatus={handleUpdateOrderStatus}
        />
      )}

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemoveItem={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onPlaceOrder={handlePlaceOrder}
        initialStep={cartStep as 1|2}
        nextCode={lastCode + 1}
      />
    </Layout>
  );
}
