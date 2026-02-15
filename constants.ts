import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'براوني الذهب الملكي',
    description: 'شوكولاتة سويسرية داكنة مع حبيبات الذهب القابلة للأكل عيار 24.',
    price: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800',
    inStock: true,
    category: 'إصدار ملكي'
  },
  {
    id: '2',
    name: 'ترافل البراونيز بالبندق',
    description: 'كرات البراونيز الغنية مغلفة بطبقة مقرمشة من البندق الفاخر والشوكولاتة.',
    price: 3.2,
    imageUrl: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=800',
    inStock: true,
    category: 'ترافل'
  },
  {
    id: '3',
    name: 'براوني الكراميل المملح الفرنسي',
    description: 'مزيج متناغم بين الشوكولاتة والملح البحري الفاخر المستورد من فرنسا.',
    price: 2.8,
    imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=800',
    inStock: true,
    category: 'كلاسيك'
  },
  {
    id: '4',
    name: 'براوني الزعفران الملكي',
    description: 'براوني فريدة بنكهة الزعفران الإيراني الأصيل والهيل.',
    price: 3.8,
    imageUrl: 'https://images.unsplash.com/photo-1582295527961-d00926017409?q=80&w=800',
    inStock: true,
    category: 'نكهات خاصة'
  },
  {
    id: '5',
    name: 'كوكيز الذهب والملح البحري',
    description: 'كوكيز كلاسيكية بقطع الشوكولاتة الداكنة ولمسة من ملح المالدون الفاخر ورقائق الذهب.',
    price: 2.2,
    imageUrl: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=800',
    inStock: true,
    category: 'كوكيز فاخرة'
  },
  {
    id: '6',
    name: 'كوكيز الفستق الحلبي الملكي',
    description: 'عجينة الفستق الحلبي الغنية مع قطع الشوكولاتة البيضاء البلجيكية.',
    price: 2.6,
    imageUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=800',
    inStock: true,
    category: 'كوكيز فاخرة'
  },
  {
    id: '7',
    name: 'كوكيز ريد فيلفت المخملية',
    description: 'كوكيز الريد فيلفت الشهيرة محشوة بكريمة الجبن الغنية وقطع الشوكولاتة البيضاء.',
    price: 2.4,
    imageUrl: 'https://images.unsplash.com/photo-1618923850107-d1a234d7a73a?q=80&w=800',
    inStock: true,
    category: 'كوكيز فاخرة'
  },
  {
    id: '8',
    name: 'كوكيز نوتيلا هازلنوت سيجنتشر',
    description: 'كوكيز مزدوجة الشوكولاتة محشوة بقلب من النوتيلا السائلة ومغطاة بالبندق المحمص.',
    price: 2.5,
    imageUrl: 'https://images.unsplash.com/photo-1590080874088-eec64895b423?q=80&w=800',
    inStock: true,
    category: 'كوكيز فاخرة'
  },
  {
    id: '9',
    name: 'كوكيز الإسبريسو والكراميل',
    description: 'توليفة مذهلة بين قهوة الإسبريسو الفاخرة وقطع الكراميل المملح والذهب.',
    price: 2.3,
    imageUrl: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?q=80&w=800',
    inStock: true,
    category: 'كوكيز فاخرة'
  }
];

export const COLORS = {
  chocolate: '#1a0f08',
  cream: '#FAF9F6',
  gold: '#D4AF37',
  white: '#FFFFFF'
};