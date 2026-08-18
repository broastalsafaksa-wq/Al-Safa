import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  MenuItem,
  MenuCategory,
  RestaurantInfo,
  HomepageContent,
  AboutContent,
  StoryMilestone,
  GalleryItem,
  CartItem
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_MENU_ITEMS,
  INITIAL_RESTAURANT_INFO,
  INITIAL_HOMEPAGE,
  INITIAL_ABOUT,
  INITIAL_STORY_MILESTONES,
  INITIAL_GALLERY_ITEMS
} from '../data/initialData';

interface RestaurantContextType {
  // Language & RTL
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  isRtl: boolean;

  // Data
  restaurantInfo: RestaurantInfo;
  updateRestaurantInfo: (info: Partial<RestaurantInfo>) => void;
  
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (id: string, item: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  toggleItemAvailability: (id: string) => void;
  reorderMenuItems: (items: MenuItem[]) => void;

  categories: MenuCategory[];
  addCategory: (cat: MenuCategory) => void;
  updateCategory: (id: string, cat: Partial<MenuCategory>) => void;
  deleteCategory: (id: string) => void;

  homepage: HomepageContent;
  updateHomepage: (content: Partial<HomepageContent>) => void;

  about: AboutContent;
  updateAbout: (content: Partial<AboutContent>) => void;

  milestones: StoryMilestone[];
  updateMilestones: (milestones: StoryMilestone[]) => void;
  addMilestone: (milestone: StoryMilestone) => void;
  updateMilestone: (index: number, milestone: StoryMilestone) => void;
  deleteMilestone: (index: number) => void;

  galleryItems: GalleryItem[];
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  updateGalleryItem: (id: string, item: Partial<GalleryItem>) => void;
  deleteGalleryItem: (id: string) => void;
  setGalleryItems: (items: GalleryItem[]) => void;

  // Cart & Order System
  cart: CartItem[];
  addToCart: (item: MenuItem, options?: { spiciness?: string; size?: string; notes?: string }) => void;
  removeFromCart: (index: number) => void;
  updateCartQuantity: (index: number, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // WhatsApp Order Helpers
  getGeneralOrderWhatsAppUrl: () => string;
  getItemOrderWhatsAppUrl: (item: MenuItem, spiciness?: string) => string;
  getCartOrderWhatsAppUrl: (customerName: string, customerPhone: string, deliveryType?: 'pickup' | 'dinein' | 'delivery', notes?: string) => string;
  getContactFormWhatsAppUrl: (name: string, phone: string, email: string, message: string) => string;

  // Modals & CMS
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isMenuDownloadOpen: boolean;
  setIsMenuDownloadOpen: (open: boolean) => void;
  selectedItemForModal: MenuItem | null;
  setSelectedItemForModal: (item: MenuItem | null) => void;

  // Reset & Backup
  resetToDefaults: () => void;
  exportDataJson: () => string;
  importDataJson: (json: string) => boolean;

  // Status
  isOpenNow: boolean;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

const STORAGE_KEYS = {
  LANG: 'safa_lang',
  INFO: 'safa_restaurant_info',
  MENU: 'safa_menu_items',
  CATEGORIES: 'safa_categories',
  HOMEPAGE: 'safa_homepage',
  ABOUT: 'safa_about',
  MILESTONES: 'safa_milestones',
  GALLERY: 'safa_gallery',
  CART: 'safa_cart'
};

export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<'en' | 'ar'>(() => {
    return (localStorage.getItem(STORAGE_KEYS.LANG) as 'en' | 'ar') || 'en';
  });

  const [restaurantInfo, setRestaurantInfo] = useState<RestaurantInfo>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.INFO);
    return saved ? { ...INITIAL_RESTAURANT_INFO, ...JSON.parse(saved) } : INITIAL_RESTAURANT_INFO;
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MENU);
    return saved ? JSON.parse(saved) : INITIAL_MENU_ITEMS;
  });

  const [categories, setCategories] = useState<MenuCategory[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [homepage, setHomepage] = useState<HomepageContent>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.HOMEPAGE);
    return saved ? { ...INITIAL_HOMEPAGE, ...JSON.parse(saved) } : INITIAL_HOMEPAGE;
  });

  const [about, setAbout] = useState<AboutContent>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ABOUT);
    return saved ? { ...INITIAL_ABOUT, ...JSON.parse(saved) } : INITIAL_ABOUT;
  });

  const [milestones, setMilestones] = useState<StoryMilestone[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MILESTONES);
    return saved ? JSON.parse(saved) : INITIAL_STORY_MILESTONES;
  });

  const [galleryItems, setGalleryItemsState] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.GALLERY);
    return saved ? JSON.parse(saved) : INITIAL_GALLERY_ITEMS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CART);
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isMenuDownloadOpen, setIsMenuDownloadOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItemForModal, setSelectedItemForModal] = useState<MenuItem | null>(null);

  // Sync Language & RTL to document
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LANG, language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  // Persist State Changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.INFO, JSON.stringify(restaurantInfo));
  }, [restaurantInfo]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.HOMEPAGE, JSON.stringify(homepage));
  }, [homepage]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ABOUT, JSON.stringify(about));
  }, [about]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MILESTONES, JSON.stringify(milestones));
  }, [milestones]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(galleryItems));
  }, [galleryItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  const setLanguage = (lang: 'en' | 'ar') => {
    setLanguageState(lang);
  };

  const isRtl = language === 'ar';

  // Restaurant Open/Closed Status
  // Opening Hours: 1:00 PM (13:00) to 2:00 AM (02:00 next day)
  const calculateIsOpen = (): boolean => {
    try {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Riyadh',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
      };
      const formatter = new Intl.DateTimeFormat([], options);
      const timeStr = formatter.format(new Date());
      const hour = parseInt(timeStr.split(':')[0], 10);
      
      return hour >= (restaurantInfo.openTimeHour ?? 13) || hour < (restaurantInfo.closeTimeHour ?? 2);
    } catch {
      return true;
    }
  };

  const [isOpenNow, setIsOpenNow] = useState(calculateIsOpen);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsOpenNow(calculateIsOpen());
    }, 60000);
    return () => clearInterval(timer);
  }, [restaurantInfo]);

  // Update Handlers
  const updateRestaurantInfo = (info: Partial<RestaurantInfo>) => {
    setRestaurantInfo(prev => ({ ...prev, ...info }));
  };

  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const newItem: MenuItem = {
      ...item,
      id: `item-${Date.now()}`
    };
    setMenuItems(prev => [newItem, ...prev]);
  };

  const updateMenuItem = (id: string, item: Partial<MenuItem>) => {
    setMenuItems(prev => prev.map(m => (m.id === id ? { ...m, ...item } : m)));
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems(prev => prev.filter(m => m.id !== id));
  };

  const toggleItemAvailability = (id: string) => {
    setMenuItems(prev => prev.map(m => (m.id === id ? { ...m, isAvailable: !m.isAvailable } : m)));
  };

  const reorderMenuItems = (items: MenuItem[]) => {
    setMenuItems(items);
  };

  const addCategory = (cat: MenuCategory) => {
    setCategories(prev => [...prev, cat]);
  };

  const updateCategory = (id: string, cat: Partial<MenuCategory>) => {
    setCategories(prev => prev.map(c => (c.id === id ? { ...c, ...cat } : c)));
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  const updateHomepage = (content: Partial<HomepageContent>) => {
    setHomepage(prev => ({ ...prev, ...content }));
  };

  const updateAbout = (content: Partial<AboutContent>) => {
    setAbout(prev => ({ ...prev, ...content }));
  };

  const updateMilestones = (items: StoryMilestone[]) => {
    setMilestones(items);
  };

  const addMilestone = (milestone: StoryMilestone) => {
    setMilestones(prev => [...prev, { ...milestone, id: milestone.id || `mile-${Date.now()}` }]);
  };

  const updateMilestone = (index: number, milestone: StoryMilestone) => {
    setMilestones(prev => {
      const next = [...prev];
      if (next[index]) {
        next[index] = milestone;
      }
      return next;
    });
  };

  const deleteMilestone = (index: number) => {
    setMilestones(prev => prev.filter((_, i) => i !== index));
  };

  // Gallery Handlers
  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = {
      ...item,
      id: `g-${Date.now()}`
    };
    setGalleryItemsState(prev => [newItem, ...prev]);
  };

  const updateGalleryItem = (id: string, item: Partial<GalleryItem>) => {
    setGalleryItemsState(prev => prev.map(g => (g.id === id ? { ...g, ...item } : g)));
  };

  const deleteGalleryItem = (id: string) => {
    setGalleryItemsState(prev => prev.filter(g => g.id !== id));
  };

  const setGalleryItems = (items: GalleryItem[]) => {
    setGalleryItemsState(items);
  };

  // Cart operations
  const addToCart = (item: MenuItem, options?: { spiciness?: string; size?: string; notes?: string }) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(
        c => c.menuItem.id === item.id && c.selectedSpice === options?.spiciness && c.selectedSize === options?.size
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += 1;
        return next;
      }
      return [
        ...prev,
        {
          menuItem: item,
          quantity: 1,
          selectedSpice: options?.spiciness,
          selectedSize: options?.size,
          specialNotes: options?.notes
        }
      ];
    });
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateCartQuantity = (index: number, delta: number) => {
    setCart(prev => {
      const next = [...prev];
      const newQty = next[index].quantity + delta;
      if (newQty <= 0) {
        return prev.filter((_, i) => i !== index);
      }
      next[index].quantity = newQty;
      return next;
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

  // WhatsApp Helper Functions
  const sanitizePhoneForWhatsApp = (raw: string): string => {
    const digits = raw.replace(/\D/g, '');
    if (digits.startsWith('05')) {
      return `966${digits.substring(1)}`;
    }
    if (digits.startsWith('966')) {
      return digits;
    }
    if (digits.startsWith('5')) {
      return `966${digits}`;
    }
    return '966510410245';
  };

  const getGeneralOrderWhatsAppUrl = (): string => {
    const phone = sanitizePhoneForWhatsApp(restaurantInfo.whatsappNumber);
    const message = language === 'ar'
      ? 'مرحباً بروستد الصفا، أود تقديم طلب.'
      : 'Hi Broast Al Safa, I would like to place an order.';
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const getItemOrderWhatsAppUrl = (item: MenuItem, spiciness?: string): string => {
    const phone = sanitizePhoneForWhatsApp(restaurantInfo.whatsappNumber);
    const itemName = language === 'ar' ? item.nameAr : item.nameEn;
    const spiceText = spiciness ? ` (${spiciness})` : '';
    
    const message = language === 'ar'
      ? `مرحباً بروستد الصفا،\n\nأود طلب:\nالصنف: ${itemName}${spiceText}\nالسعر: ${item.price} ريال سعودي\n\nيرجى تأكيد التوفر.`
      : `Hi Broast Al Safa,\n\nI would like to order:\nItem: ${itemName}${spiceText}\nPrice: SAR ${item.price}\n\nPlease confirm availability.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const getCartOrderWhatsAppUrl = (
    customerName: string,
    customerPhone: string,
    orderType: 'pickup' | 'dinein' | 'delivery' = 'pickup',
    notes?: string
  ): string => {
    const phone = sanitizePhoneForWhatsApp(restaurantInfo.whatsappNumber);
    const isArabic = language === 'ar';

    let message = isArabic ? `*طلب جديد من بروستد الصفا* 🍗\n\n` : `*New Order - Broast Al Safa* 🍗\n\n`;

    if (customerName) {
      message += isArabic ? `👤 اسم العميل: ${customerName}\n` : `👤 Customer Name: ${customerName}\n`;
    }
    if (customerPhone) {
      message += isArabic ? `📱 رقم الجوال: ${customerPhone}\n` : `📱 Mobile Number: ${customerPhone}\n`;
    }

    const typeLabel = isArabic
      ? orderType === 'pickup' ? 'استلام من المطعم (Takeaway)' : orderType === 'dinein' ? 'تناول داخل المطعم (Dine-in)' : 'توصيل (Delivery)'
      : orderType === 'pickup' ? 'Takeaway / Pickup' : orderType === 'dinein' ? 'Dine-in' : 'Delivery';

    message += isArabic ? `📦 نوع الطلب: ${typeLabel}\n\n` : `📦 Order Type: ${typeLabel}\n\n`;
    message += isArabic ? `*الأصناف المطلوبة:*\n` : `*Items:*\n`;

    cart.forEach((c, idx) => {
      const name = isArabic ? c.menuItem.nameAr : c.menuItem.nameEn;
      const spice = c.selectedSpice ? ` [${c.selectedSpice}]` : '';
      const subtotal = c.menuItem.price * c.quantity;
      message += `${idx + 1}. ${c.quantity}x ${name}${spice} — SAR ${subtotal}\n`;
      if (c.specialNotes) {
        message += `   └ ملاحظة: ${c.specialNotes}\n`;
      }
    });

    message += `\n💰 *الإجمالي / Total: SAR ${cartTotal}*\n`;

    if (notes) {
      message += isArabic ? `\n📝 ملاحظات إضافية: ${notes}\n` : `\n📝 Additional Notes: ${notes}\n`;
    }

    message += isArabic
      ? `\nيرجى تأكيد الاستلام ووقت التحضير. شكراً!`
      : `\nPlease confirm receipt and estimated preparation time. Thank you!`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const getContactFormWhatsAppUrl = (name: string, phoneInput: string, email: string, messageText: string): string => {
    const phone = sanitizePhoneForWhatsApp(restaurantInfo.whatsappNumber);
    const message = `Hi Broast Al Safa,\n\nI would like to contact you.\n\nName: ${name}\nPhone: ${phoneInput}\nEmail: ${email}\n\nMessage:\n${messageText}\n\nPlease get back to me.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const resetToDefaults = () => {
    localStorage.clear();
    setRestaurantInfo(INITIAL_RESTAURANT_INFO);
    setMenuItems(INITIAL_MENU_ITEMS);
    setCategories(INITIAL_CATEGORIES);
    setHomepage(INITIAL_HOMEPAGE);
    setAbout(INITIAL_ABOUT);
    setMilestones(INITIAL_STORY_MILESTONES);
    setGalleryItemsState(INITIAL_GALLERY_ITEMS);
    setCart([]);
  };

  const exportDataJson = (): string => {
    const data = {
      restaurantInfo,
      menuItems,
      categories,
      homepage,
      about,
      milestones,
      galleryItems,
      exportedAt: new Date().toISOString()
    };
    return JSON.stringify(data, null, 2);
  };

  const importDataJson = (json: string): boolean => {
    try {
      const data = JSON.parse(json);
      if (data.restaurantInfo) setRestaurantInfo(data.restaurantInfo);
      if (data.menuItems) setMenuItems(data.menuItems);
      if (data.categories) setCategories(data.categories);
      if (data.homepage) setHomepage(data.homepage);
      if (data.about) setAbout(data.about);
      if (data.milestones) setMilestones(data.milestones);
      if (data.galleryItems) setGalleryItemsState(data.galleryItems);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <RestaurantContext.Provider
      value={{
        language,
        setLanguage,
        isRtl,
        restaurantInfo,
        updateRestaurantInfo,
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        toggleItemAvailability,
        reorderMenuItems,
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        homepage,
        updateHomepage,
        about,
        updateAbout,
        milestones,
        updateMilestones,
        addMilestone,
        updateMilestone,
        deleteMilestone,
        galleryItems,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        setGalleryItems,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        getGeneralOrderWhatsAppUrl,
        getItemOrderWhatsAppUrl,
        getCartOrderWhatsAppUrl,
        getContactFormWhatsAppUrl,
        isAdminOpen,
        setIsAdminOpen,
        isMenuDownloadOpen,
        setIsMenuDownloadOpen,
        selectedItemForModal,
        setSelectedItemForModal,
        resetToDefaults,
        exportDataJson,
        importDataJson,
        isOpenNow
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
};

