
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Product, Order, OrderStatus, HeroContent, SiteTheme } from '../types';
import { generateMarketingDescription } from '../services/geminiService';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  heroContent: HeroContent;
  siteTheme: SiteTheme;
  onUpdateTheme: (theme: SiteTheme) => void;
  onUpdateHero: (content: HeroContent) => void;
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  products, 
  orders, 
  heroContent,
  siteTheme,
  onUpdateTheme,
  onUpdateHero,
  onUpdateProduct, 
  onAddProduct, 
  onDeleteProduct, 
  onUpdateOrderStatus 
}) => {
  const [activeView, setActiveView] = useState<'orders' | 'products' | 'add' | 'edit' | 'hero'>('orders');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [previewProof, setPreviewProof] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [lastOrderCount, setLastOrderCount] = useState(orders.length);
  const [showNewOrderAlert, setShowNewOrderAlert] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const heroFileInputRef = useRef<HTMLInputElement>(null);
  const notificationAudio = useRef<HTMLAudioElement | null>(null);

  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    inStock: true,
    category: 'إصدار فاخر'
  });

  const [heroFormData, setHeroFormData] = useState<HeroContent>(heroContent);
  const [themeFormData, setThemeFormData] = useState<SiteTheme>(siteTheme);

  useEffect(() => {
    if (orders.length > lastOrderCount) {
      setShowNewOrderAlert(true);
      try {
        if (!notificationAudio.current) {
          notificationAudio.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
        }
        notificationAudio.current.play().catch(() => console.log('Audio playback blocked'));
      } catch (e) {
        console.error('Audio notification failed');
      }
      setTimeout(() => setShowNewOrderAlert(false), 8000);
    }
    setLastOrderCount(orders.length);
  }, [orders.length, lastOrderCount]);

  const handleGenerateDesc = async () => {
    if (!formData.name) return;
    setIsGenerating(true);
    const desc = await generateMarketingDescription(formData.name);
    setFormData(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, isHero: boolean = false) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isHero) {
          setHeroFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
        } else {
          setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
        }
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.imageUrl || !formData.price) return;
    if (activeView === 'edit' && editingProductId) {
      onUpdateProduct({ ...formData, id: editingProductId });
    } else {
      onAddProduct(formData);
    }
    resetForm();
    setActiveView('products');
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateHero(heroFormData);
    onUpdateTheme(themeFormData);
    alert('تم تحديث واجهة الموقع وألوانه بنجاح!');
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', price: 0, imageUrl: '', inStock: true, category: 'إصدار فاخر' });
    setEditingProductId(null);
  };

  const startEdit = (product: Product) => {
    setFormData({ name: product.name, description: product.description, price: product.price, imageUrl: product.imageUrl, inStock: product.inStock, category: product.category });
    setEditingProductId(product.id);
    setActiveView('edit');
  };

  const confirmDelete = (id: string) => {
    onDeleteProduct(id);
    setDeletingId(null);
  };

  const getStatusRowClass = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.DELIVERED:
        return 'bg-green-100/50 border-green-200';
      case OrderStatus.CANCELLED:
        return 'bg-red-100/50 border-red-200';
      default:
        return 'bg-yellow-50 border-yellow-100';
    }
  };

  const getStatusBadgeClass = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.DELIVERED:
        return 'bg-green-600 text-white';
      case OrderStatus.CANCELLED:
        return 'bg-red-600 text-white';
      default:
        return 'bg-yellow-500 text-[#1a0f08]';
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-12 pb-24 relative">
      {showNewOrderAlert && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] bg-[#1a0f08] text-white px-10 py-6 luxury-border shadow-[0_30px_90px_rgba(0,0,0,0.4)] animate-bounce flex items-center gap-6">
          <div className="relative">
            <div className="w-4 h-4 rounded-full bg-[var(--gold)] animate-ping absolute inset-0"></div>
            <div className="w-4 h-4 rounded-full bg-[var(--gold)] relative"></div>
          </div>
          <div className="text-right">
            <span className="cinzel font-black tracking-widest text-sm block">NEW ROYAL ORDER RECEIVED</span>
            <span className="text-[10px] text-[var(--gold)] opacity-80 uppercase tracking-widest">تحقق من قائمة الطلبات الآن</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-8 md:space-y-0">
          <div>
            <h2 className="cinzel text-4xl font-black text-[#1a0f08] tracking-widest mb-2 uppercase">Management Center</h2>
            <div className="h-1 w-20 gold-bg"></div>
          </div>
          <div className="flex luxury-border p-1 bg-white shadow-sm overflow-hidden flex-wrap justify-center">
            <button 
              onClick={() => setActiveView('orders')} 
              className={`px-6 py-4 text-[10px] uppercase tracking-widest font-bold transition-all flex items-center gap-2 ${activeView === 'orders' ? 'bg-[#1a0f08] text-white shadow-xl' : 'text-[#1a0f08]/50 hover:text-[#1a0f08]'}`}
            >
              الطلبات 
              <span className={`bg-[var(--gold)] text-[#1a0f08] px-2 py-0.5 rounded-full text-[10px] ${showNewOrderAlert ? 'animate-pulse' : ''}`}>
                {orders.length}
              </span>
            </button>
            <button onClick={() => setActiveView('products')} className={`px-6 py-4 text-[10px] uppercase tracking-widest font-bold transition-all ${activeView === 'products' ? 'bg-[#1a0f08] text-white shadow-xl' : 'text-[#1a0f08]/50 hover:text-[#1a0f08]'}`}>
              المجموعة الحالية
            </button>
            <button onClick={() => { setActiveView('hero'); }} className={`px-6 py-4 text-[10px] uppercase tracking-widest font-bold transition-all ${activeView === 'hero' ? 'bg-[#1a0f08] text-white shadow-xl' : 'text-[#1a0f08]/50 hover:text-[#1a0f08]'}`}>
              تعديل الواجهة
            </button>
            <button onClick={() => { resetForm(); setActiveView('add'); }} className={`px-6 py-4 text-[10px] uppercase tracking-widest font-bold transition-all ${activeView === 'add' ? 'bg-[#1a0f08] text-white shadow-xl' : 'text-[#1a0f08]/50 hover:text-[#1a0f08]'}`}>
              + ابتكار جديد
            </button>
          </div>
        </div>

        {activeView === 'orders' && (
          <div className="bg-white luxury-border shadow-2xl overflow-hidden animate-in fade-in">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-[#1a0f08] text-white uppercase tracking-[0.2em] text-[10px]">
                    <th className="p-6">الوقت</th>
                    <th className="p-6">الكود المرجعي</th>
                    <th className="p-6">العميل الفخري</th>
                    <th className="p-6">تفاصيل المحتوى</th>
                    <th className="p-6">إجمالي القيمة</th>
                    <th className="p-6">الإثبات</th>
                    <th className="p-6">الحالة الحالية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4AF37]/10">
                  {orders.map(order => (
                    <tr key={order.id} className={`transition-all duration-500 border-l-8 ${getStatusRowClass(order.status)}`}>
                      <td className="p-6 text-[9px] font-black uppercase tracking-tighter text-[#1a0f08]/60">
                        {new Date(order.timestamp).toLocaleTimeString('ar-SA')}
                      </td>
                      <td className="p-6 cinzel text-[#1a0f08] font-black text-xl">{order.orderCode}</td>
                      <td className="p-6">
                        <div className="font-black text-[#1a0f08] text-sm uppercase tracking-wide">{order.customerName}</div>
                        <div className="text-[10px] text-[#1a0f08]/40 mt-1">{order.phone}</div>
                        <div className="text-[9px] text-[#1a0f08]/30 mt-1 italic">{order.address}</div>
                      </td>
                      <td className="p-6">
                        <div className="flex flex-wrap gap-2">
                          {order.items.map(item => (
                            <span key={item.id} className="text-[9px] font-bold px-3 py-1 bg-[#1a0f08]/5 border border-[#1a0f08]/10 rounded-full">
                              {item.name} × {item.quantity}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-6 cinzel font-bold text-[#1a0f08]">{order.total.toFixed(3)} BHD</td>
                      <td className="p-6">
                        {order.paymentProofUrl ? (
                          <button 
                            onClick={() => setPreviewProof(order.paymentProofUrl!)}
                            style={{ color: siteTheme.primary, borderColor: siteTheme.primary }}
                            className="text-[9px] font-black uppercase border-b-2 hover:bg-[var(--gold)] hover:text-white px-2 py-1 transition-all"
                          >
                            عرض الإثبات
                          </button>
                        ) : <span className="text-[9px] opacity-30 italic">بانتظار الإرفاق</span>}
                      </td>
                      <td className="p-6">
                        <div className={`p-1.5 rounded-lg flex items-center transition-colors shadow-sm ${getStatusBadgeClass(order.status)}`}>
                          <select 
                            value={order.status}
                            onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as OrderStatus)}
                            className="bg-transparent cinzel text-[10px] font-black outline-none cursor-pointer w-full"
                          >
                            {Object.values(OrderStatus).map(status => (
                              <option key={status} value={status} className="text-[#1a0f08]">{status}</option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {orders.length === 0 && (
                <div className="p-20 text-center text-[#1a0f08]/20 cinzel tracking-widest text-sm uppercase">No orders recorded yet</div>
              )}
            </div>
          </div>
        )}

        {previewProof && (
          <div className="fixed inset-0 bg-[#1a0f08]/98 z-[500] flex items-center justify-center p-12 backdrop-blur-2xl animate-in fade-in" onClick={() => setPreviewProof(null)}>
            <div className="relative max-w-4xl w-full h-full flex items-center justify-center">
              <img src={previewProof} className="max-w-full max-h-full object-contain luxury-border shadow-[0_0_100px_rgba(212,175,55,0.3)]" alt="Proof" />
              <button style={{ backgroundColor: siteTheme.primary }} className="absolute -top-4 -right-4 text-[#1a0f08] w-12 h-12 rounded-full flex items-center justify-center text-3xl font-bold hover:bg-white transition-all shadow-xl">&times;</button>
            </div>
          </div>
        )}

        {activeView === 'products' && (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 animate-in fade-in">
              {products.map(product => (
                <div key={product.id} className={`bg-white luxury-border p-8 flex flex-col shadow-sm relative overflow-hidden group transition-all duration-500 ${deletingId === product.id ? 'ring-4 ring-red-500/20 shadow-red-100 shadow-xl' : ''}`}>
                  <div className="relative h-56 w-full mb-8 overflow-hidden luxury-border bg-[#FAF9F6]">
                    <img src={product.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" alt={product.name} />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="cinzel text-white font-black text-[10px] tracking-widest border border-white/30 px-6 py-2">SOLD OUT</span>
                      </div>
                    )}
                  </div>
                  <h4 className="serif text-3xl font-bold mb-2 text-[#1a0f08]">{product.name}</h4>
                  <div className="flex justify-between items-center mb-8">
                    <p style={{ color: siteTheme.primary }} className="cinzel font-black text-xl">{product.price.toFixed(3)} <span className="text-xs">BHD</span></p>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#1a0f08]/30 italic">{product.category}</span>
                  </div>
                  
                  <div className="mt-auto flex gap-4">
                    {deletingId === product.id ? (
                      <div className="flex w-full gap-3 animate-in slide-in-from-bottom-4 duration-500">
                        <button onClick={() => confirmDelete(product.id)} className="flex-[2] py-4 bg-red-600 text-white text-[10px] font-black uppercase hover:bg-red-800 transition-all shadow-lg shadow-red-200">تأكيد الحذف</button>
                        <button onClick={() => setDeletingId(null)} className="flex-1 py-4 border-2 border-[#1a0f08]/5 text-[#1a0f08]/60 text-[10px] font-black uppercase hover:bg-gray-100 transition-all">إلغاء</button>
                      </div>
                    ) : (
                      <>
                        <button onClick={() => startEdit(product)} className="flex-[2] py-4 bg-[#1a0f08] text-white text-[10px] font-black uppercase hover:bg-[var(--gold)] hover:text-[#1a0f08] transition-all shadow-md active:scale-95">تعديل</button>
                        <button onClick={() => setDeletingId(product.id)} className="flex-1 py-4 border-2 border-red-100 text-red-400 text-[10px] font-black uppercase hover:bg-red-50 hover:text-red-600 transition-all">حذف</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
           </div>
        )}

        {activeView === 'hero' && (
          <div className="bg-white luxury-border p-12 max-w-4xl mx-auto shadow-[0_50px_100px_rgba(0,0,0,0.1)] relative animate-in zoom-in-95 duration-700">
            <div className="absolute top-0 left-0 w-2 h-full gold-bg"></div>
            <h3 className="serif text-4xl font-bold mb-12 text-[#1a0f08]">تعديل واجهة المتجر وألوان الهوية</h3>
            <form onSubmit={handleHeroSubmit} className="space-y-12">
               {/* Color Theme Section */}
               <div className="p-8 bg-[#FAF9F6] luxury-border space-y-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-1.5 h-6 gold-bg"></div>
                    <h4 className="cinzel text-xs font-black tracking-widest uppercase">Website Color Palette</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-[#1a0f08]/60 uppercase tracking-widest block">اللون الأساسي (أزرار وتفاصيل)</label>
                      <div className="flex items-center gap-4">
                        <input type="color" value={themeFormData.primary} onChange={e=>setThemeFormData({...themeFormData, primary:e.target.value})} className="w-16 h-16 rounded-lg cursor-pointer border-none bg-transparent" />
                        <span className="font-mono text-xs font-bold text-[#1a0f08]/40 uppercase">{themeFormData.primary}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-[#1a0f08]/60 uppercase tracking-widest block">اللون الفرعي (خلفيات وقوائم)</label>
                      <div className="flex items-center gap-4">
                        <input type="color" value={themeFormData.secondary} onChange={e=>setThemeFormData({...themeFormData, secondary:e.target.value})} className="w-16 h-16 rounded-lg cursor-pointer border-none bg-transparent" />
                        <span className="font-mono text-xs font-bold text-[#1a0f08]/40 uppercase">{themeFormData.secondary}</span>
                      </div>
                    </div>
                  </div>
               </div>

               <div className="space-y-3">
                  <label style={{ color: siteTheme.primary }} className="text-[10px] font-black uppercase tracking-widest block">العنوان الرئيسي (Hero Title)</label>
                  <input required value={heroFormData.title} onChange={e=>setHeroFormData({...heroFormData, title:e.target.value})} className="w-full bg-transparent border-b-2 border-[#1a0f08]/10 py-4 text-2xl outline-none focus:border-[var(--gold)] transition-all font-black uppercase" />
               </div>
               <div className="space-y-5">
                  <label style={{ color: siteTheme.primary }} className="text-[10px] font-black uppercase tracking-widest block">الوصف الترحيبي (Hero Subtitle)</label>
                  <textarea required rows={4} value={heroFormData.subtitle} onChange={e=>setHeroFormData({...heroFormData, subtitle:e.target.value})} className="w-full bg-[#FAF9F6] p-8 outline-none border-2 border-transparent focus:border-[var(--gold)] transition-all italic text-lg" />
               </div>
               <div className="flex flex-col md:flex-row items-center gap-12">
                 <div className="flex-1 w-full">
                    <button type="button" onClick={()=>heroFileInputRef.current?.click()} className="w-full py-8 border-2 border-dashed border-[#D4AF37]/30 bg-[#FAF9F6] text-xs font-black uppercase tracking-widest">ارفع صورة الواجهة الجديدة</button>
                    <input type="file" ref={heroFileInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, true)} />
                 </div>
                 {heroFormData.imageUrl && <img src={heroFormData.imageUrl} className="h-56 w-56 object-cover luxury-border shadow-lg" alt="Hero Preview" />}
               </div>
               <button type="submit" disabled={isUploading} className="w-full py-8 bg-[#1a0f08] text-white cinzel font-black tracking-[0.4em] hover:bg-[var(--gold)] hover:text-[#1a0f08] transition-all uppercase">حفظ جميع التعديلات</button>
            </form>
          </div>
        )}

        {(activeView === 'add' || activeView === 'edit') && (
           <div className="bg-white luxury-border p-12 max-w-4xl mx-auto shadow-[0_50px_100px_rgba(0,0,0,0.1)] relative animate-in zoom-in-95 duration-700">
              <div className="absolute top-0 left-0 w-2 h-full gold-bg"></div>
              <h3 className="serif text-4xl font-bold mb-12 text-[#1a0f08]">{activeView === 'edit' ? 'تحديث القطعة' : 'ابتكار قطعة جديدة'}</h3>
              <form onSubmit={handleFormSubmit} className="space-y-12">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   <div className="space-y-3">
                      <label style={{ color: siteTheme.primary }} className="text-[10px] font-black uppercase tracking-widest block">المسمى التجاري</label>
                      <input required value={formData.name} onChange={e=>setFormData({...formData, name:e.target.value})} className="w-full bg-transparent border-b-2 border-[#1a0f08]/10 py-4 text-xl outline-none focus:border-[var(--gold)] transition-all font-bold" />
                   </div>
                   <div className="space-y-3">
                      <label style={{ color: siteTheme.primary }} className="text-[10px] font-black uppercase tracking-widest block">القيمة (BHD)</label>
                      <input required type="number" step="0.001" value={formData.price || ''} onChange={e=>setFormData({...formData, price:parseFloat(e.target.value)})} className="w-full bg-transparent border-b-2 border-[#1a0f08]/10 py-4 text-xl outline-none focus:border-[var(--gold)] transition-all font-bold" />
                   </div>
                 </div>
                 <div className="space-y-5">
                    <div className="flex justify-between items-center">
                      <label style={{ color: siteTheme.primary }} className="text-[10px] font-black uppercase tracking-widest">الوصف</label>
                      <button type="button" onClick={handleGenerateDesc} disabled={isGenerating || !formData.name} style={{ borderBottomColor: siteTheme.primary }} className="text-[9px] font-black text-[#1a0f08] border-b-2 uppercase">توليد بالذكاء الاصطناعي ✨</button>
                    </div>
                    <textarea required rows={4} value={formData.description} onChange={e=>setFormData({...formData, description:e.target.value})} className="w-full bg-[#FAF9F6] p-8 outline-none border-2 border-transparent focus:border-[var(--gold)] transition-all italic" />
                 </div>
                 <div className="flex flex-col md:flex-row items-center gap-12">
                   <div className="flex-1 w-full">
                      <button type="button" onClick={()=>fileInputRef.current?.click()} className="w-full py-8 border-2 border-dashed border-[#D4AF37]/30 bg-[#FAF9F6] text-xs font-black">ارفع صورة المنتج</button>
                      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, false)} />
                   </div>
                   {formData.imageUrl && <img src={formData.imageUrl} className="h-56 w-56 object-cover luxury-border" alt="Preview" />}
                 </div>
                 <button type="submit" disabled={isUploading} className="w-full py-8 bg-[#1a0f08] text-white cinzel font-black tracking-[0.4em] hover:bg-[var(--gold)] hover:text-[#1a0f08] transition-all">حفظ التغييرات</button>
              </form>
           </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
