import React, { useState, useMemo, useRef } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { MenuItem, CategoryId, StoryMilestone, GalleryItem, AboutValueItem } from '../types';
import { BrandLogo } from './BrandLogo';
import {
  X,
  Plus,
  Trash2,
  Edit2,
  Save,
  RotateCcw,
  Download,
  Upload,
  CheckCircle,
  Eye,
  EyeOff,
  Store,
  Utensils,
  Home,
  Info,
  Phone,
  Search,
  Flame,
  Sparkles,
  Image as ImageIcon,
  Check,
  RefreshCw,
  Calendar,
  Layers,
  Camera,
  MapPin
} from 'lucide-react';

import heroImage from '../assets/images/broast_hero_platter_1787066940014.jpg';
import shopExteriorImage from '../assets/images/broast_shop_exterior_1787067029287.jpg';
import broastMealImage from '../assets/images/crispy_broast_meal_1787066958961.jpg';
import burgerImage from '../assets/images/crispy_chicken_burger_1787066972118.jpg';
import loadedFriesImage from '../assets/images/loaded_cheese_fries_1787066985853.jpg';
import wrapImage from '../assets/images/crispy_chicken_wrap_1787067007082.jpg';
import stripsImage from '../assets/images/crispy_chicken_strips_1787067046975.jpg';
import drinksImage from '../assets/images/refreshing_drinks_1787067063341.jpg';

const PRESET_IMAGES = [
  { label: 'Broasted Meal', url: broastMealImage },
  { label: 'Broast Feast', url: heroImage },
  { label: 'Shop Storefront', url: shopExteriorImage },
  { label: 'Crispy Burger', url: burgerImage },
  { label: 'Loaded Fries', url: loadedFriesImage },
  { label: 'Chicken Wrap', url: wrapImage },
  { label: 'Chicken Strips', url: stripsImage },
  { label: 'Beverages', url: drinksImage },
  { label: 'Seafood Fillet', url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80' },
  { label: 'Shrimp Basket', url: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&auto=format&fit=crop&q=80' },
  { label: 'Grilled Kebab', url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80' },
  { label: 'Hummus Dip', url: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=600&auto=format&fit=crop&q=80' },
  { label: 'Club Sandwich', url: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=600&auto=format&fit=crop&q=80' },
];

export const AdminModal: React.FC = () => {
  const {
    isAdminOpen,
    setIsAdminOpen,
    restaurantInfo,
    updateRestaurantInfo,
    menuItems,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleItemAvailability,
    categories,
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
    resetToDefaults,
    exportDataJson,
    importDataJson,
    language
  } = useRestaurant();

  const [activeTab, setActiveTab] = useState<'menu' | 'branding' | 'about' | 'gallery' | 'info' | 'homepage' | 'backup'>('menu');
  const [adminSearch, setAdminSearch] = useState<string>('');
  const [adminCatFilter, setAdminCatFilter] = useState<string>('all');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isAddingItem, setIsAddingItem] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Logo upload state & temp URL input
  const [customLogoUrlInput, setCustomLogoUrlInput] = useState<string>(restaurantInfo.logoUrl || '');
  const [previewBgDark, setPreviewBgDark] = useState<boolean>(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // About shop photo upload state
  const [aboutShopUrlInput, setAboutShopUrlInput] = useState<string>(about.shopPhoto || '');
  const aboutFileInputRef = useRef<HTMLInputElement>(null);

  // Story Milestones state
  const [isAddingMilestone, setIsAddingMilestone] = useState<boolean>(false);
  const [editingMilestoneIdx, setEditingMilestoneIdx] = useState<number | null>(null);
  const [milestoneDraft, setMilestoneDraft] = useState<StoryMilestone>({
    year: '2026',
    titleEn: '',
    titleAr: '',
    descriptionEn: '',
    descriptionAr: ''
  });

  // Gallery Management state
  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState<string>('All');
  const [isAddingGalleryItem, setIsAddingGalleryItem] = useState<boolean>(false);
  const [editingGalleryItem, setEditingGalleryItem] = useState<GalleryItem | null>(null);
  const [newGalleryDraft, setNewGalleryDraft] = useState<Omit<GalleryItem, 'id'>>({
    title: '',
    titleAr: '',
    image: heroImage,
    category: 'Food'
  });
  const galleryFileInputRef = useRef<HTMLInputElement>(null);
  const editGalleryFileInputRef = useRef<HTMLInputElement>(null);

  // New item draft state
  const [newItemDraft, setNewItemDraft] = useState<Omit<MenuItem, 'id'>>({
    nameEn: '',
    nameAr: '',
    descriptionEn: '',
    descriptionAr: '',
    price: 15,
    categoryId: 'broasted-chicken',
    image: broastMealImage,
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 500,
    macros: { carbs: '', fat: '', protein: '' }
  });

  const filteredMenuItems = useMemo(() => {
    return menuItems.filter(item => {
      if (adminCatFilter !== 'all' && item.categoryId !== adminCatFilter) return false;
      if (adminSearch.trim()) {
        const q = adminSearch.toLowerCase();
        const matchesEn = item.nameEn.toLowerCase().includes(q) || item.descriptionEn.toLowerCase().includes(q);
        const matchesAr = item.nameAr.toLowerCase().includes(q) || item.descriptionAr.toLowerCase().includes(q);
        if (!matchesEn && !matchesAr) return false;
      }
      return true;
    });
  }, [menuItems, adminCatFilter, adminSearch]);

  const filteredGalleryList = useMemo(() => {
    if (galleryCategoryFilter === 'All') return galleryItems;
    return galleryItems.filter(item => item.category.toLowerCase() === galleryCategoryFilter.toLowerCase());
  }, [galleryItems, galleryCategoryFilter]);

  const uniqueGalleryCategories = useMemo(() => {
    return ['All', ...Array.from(new Set(galleryItems.map(item => item.category)))];
  }, [galleryItems]);

  if (!isAdminOpen) return null;

  const triggerSuccess = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleSaveNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemDraft.nameEn.trim() || !newItemDraft.nameAr.trim()) {
      alert('Please provide item name in English and Arabic');
      return;
    }
    addMenuItem(newItemDraft);
    setIsAddingItem(false);
    setNewItemDraft({
      nameEn: '',
      nameAr: '',
      descriptionEn: '',
      descriptionAr: '',
      price: 15,
      categoryId: 'broasted-chicken',
      image: broastMealImage,
      isPopular: false,
      isSpicy: false,
      isAvailable: true,
      calories: 500,
      macros: { carbs: '', fat: '', protein: '' }
    });
    triggerSuccess();
  };

  const handleSaveEditingItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    updateMenuItem(editingItem.id, editingItem);
    setEditingItem(null);
    triggerSuccess();
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        const ok = importDataJson(content);
        if (ok) {
          alert('Data imported successfully!');
          triggerSuccess();
        } else {
          alert('Failed to parse JSON backup file.');
        }
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadBackup = () => {
    const json = exportDataJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `broast_al_safa_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  // Logo file upload handler
  const handleLogoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validate image file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, SVG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Data = event.target?.result as string;
      if (base64Data) {
        updateRestaurantInfo({
          logoUrl: base64Data,
          logoType: 'image'
        });
        setCustomLogoUrlInput(base64Data);
        triggerSuccess();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyLogoUrl = () => {
    if (!customLogoUrlInput.trim()) {
      alert('Please enter a valid image URL.');
      return;
    }
    updateRestaurantInfo({
      logoUrl: customLogoUrlInput.trim(),
      logoType: 'image'
    });
    triggerSuccess();
  };

  const handleResetToVectorLogo = () => {
    updateRestaurantInfo({
      logoUrl: '',
      logoType: 'vector'
    });
    setCustomLogoUrlInput('');
    triggerSuccess();
  };

  // Shop Photo handlers
  const handleAboutShopFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Data = event.target?.result as string;
      if (base64Data) {
        updateAbout({ shopPhoto: base64Data });
        setAboutShopUrlInput(base64Data);
        triggerSuccess();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyAboutShopUrl = () => {
    if (!aboutShopUrlInput.trim()) {
      alert('Please enter an image URL.');
      return;
    }
    updateAbout({ shopPhoto: aboutShopUrlInput.trim() });
    triggerSuccess();
  };

  // Milestones handlers
  const handleSaveMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!milestoneDraft.year.trim() || !milestoneDraft.titleEn.trim() || !milestoneDraft.titleAr.trim()) {
      alert('Please provide year and title in English and Arabic.');
      return;
    }
    if (editingMilestoneIdx !== null) {
      updateMilestone(editingMilestoneIdx, milestoneDraft);
      setEditingMilestoneIdx(null);
    } else {
      addMilestone(milestoneDraft);
      setIsAddingMilestone(false);
    }
    setMilestoneDraft({
      year: '2026',
      titleEn: '',
      titleAr: '',
      descriptionEn: '',
      descriptionAr: ''
    });
    triggerSuccess();
  };

  // Gallery handlers
  const handleGalleryFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isEditing = false) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Data = event.target?.result as string;
      if (base64Data) {
        if (isEditing && editingGalleryItem) {
          setEditingGalleryItem({ ...editingGalleryItem, image: base64Data });
        } else {
          setNewGalleryDraft(prev => ({ ...prev, image: base64Data }));
        }
        triggerSuccess();
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveNewGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryDraft.title.trim() || !newGalleryDraft.titleAr.trim()) {
      alert('Please provide a title in English and Arabic.');
      return;
    }
    addGalleryItem(newGalleryDraft);
    setIsAddingGalleryItem(false);
    setNewGalleryDraft({
      title: '',
      titleAr: '',
      image: heroImage,
      category: 'Food'
    });
    triggerSuccess();
  };

  const handleSaveEditingGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGalleryItem) return;
    updateGalleryItem(editingGalleryItem.id, editingGalleryItem);
    setEditingGalleryItem(null);
    triggerSuccess();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
      onClick={() => setIsAdminOpen(false)}
    >
      <div
        className="w-full max-w-5xl bg-[#141416] border border-zinc-700/80 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/95">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" showText={false} badgeStyle="white-circle" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-white">
                  {language === 'ar' ? 'لوحة تحكم وتخصيص الموقع' : 'Restaurant CMS Dashboard'}
                </h3>
                <span className="text-[10px] bg-amber-500/20 text-yellow-400 border border-amber-500/40 px-2 py-0.5 rounded-full font-bold">
                  No-Code Admin
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                {language === 'ar'
                  ? 'عدل الشعار، المنيو، قصة المطعم، ومعرض الصور فوراً دون لمس الكود'
                  : 'Customize logo, menu, story & journey, photo gallery, and contacts easily'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {saveSuccess && (
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 bg-emerald-950/90 px-3 py-1 rounded-xl border border-emerald-700 shadow-sm animate-pulse">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'تم الحفظ!' : 'Saved!'}</span>
              </span>
            )}
            <button
              onClick={() => setIsAdminOpen(false)}
              className="p-2 text-zinc-400 hover:text-white rounded-xl hover:bg-zinc-800 transition-colors"
              aria-label="Close dashboard"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-zinc-800 bg-zinc-950 px-3 sm:px-4 overflow-x-auto gap-1">
          {[
            { id: 'menu', labelEn: `Menu & Prices (${menuItems.length})`, labelAr: `المنيو والأسعار (${menuItems.length})`, icon: Utensils },
            { id: 'branding', labelEn: 'Logo & Branding', labelAr: 'الشعار والهوية', icon: Sparkles },
            { id: 'about', labelEn: 'Our Story & Journey', labelAr: 'عن المطعم والمسيرة', icon: Info },
            { id: 'gallery', labelEn: `Photo Gallery (${galleryItems.length})`, labelAr: `معرض الصور (${galleryItems.length})`, icon: ImageIcon },
            { id: 'info', labelEn: 'Contact & Location (NAP)', labelAr: 'بيانات التواصل والموقع', icon: Store },
            { id: 'homepage', labelEn: 'Hero & Announcements', labelAr: 'الواجهة والإعلانات', icon: Home },
            { id: 'backup', labelEn: 'Backup & Restore', labelAr: 'النسخ الاحتياطي', icon: Download },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setIsAddingItem(false);
                  setEditingItem(null);
                  setIsAddingMilestone(false);
                  setEditingMilestoneIdx(null);
                  setIsAddingGalleryItem(false);
                  setEditingGalleryItem(null);
                }}
                className={`flex items-center gap-2 py-3 px-3 sm:px-4 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-yellow-400 border-amber-400 bg-zinc-900/60'
                    : 'text-zinc-400 border-transparent hover:text-zinc-200 hover:bg-zinc-900/30'
                }`}
              >
                <Icon className="w-4 h-4 text-amber-400" />
                <span>{language === 'ar' ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB: LOGO & BRANDING */}
          {activeTab === 'branding' && (
            <div className="space-y-6">
              
              {/* Header description */}
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>{language === 'ar' ? 'تخصيص وتغيير شعار المطعم والهوية البصرية' : 'Customize & Change Restaurant Logo'}</span>
                </h4>
                <p className="text-xs text-zinc-400 mt-1">
                  {language === 'ar'
                    ? 'يمكنك رفع صورة شعار جديدة من جهازك، إدخال رابط صورة، أو استخدام الشعار الرسمي للمطعم.'
                    : 'Upload a new logo image from your device, paste an image link, or use the official high-resolution vector emblem.'}
                </p>
              </div>

              {/* Logo Preview & Customization Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Column: Live Logo Previews */}
                <div className="lg:col-span-5 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <span className="text-xs font-bold text-zinc-300">
                      {language === 'ar' ? 'معاينة الشعار المباشرة' : 'Live Logo Preview'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewBgDark(!previewBgDark)}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700"
                    >
                      {previewBgDark ? '☀️ Light BG' : '🌙 Dark BG'}
                    </button>
                  </div>

                  {/* Main Preview Container */}
                  <div className={`p-6 rounded-2xl border transition-colors flex flex-col items-center justify-center gap-4 ${
                    previewBgDark 
                      ? 'bg-[#0F0F0F] border-zinc-800' 
                      : 'bg-zinc-100 border-zinc-300'
                  }`}>
                    {/* Big Display */}
                    <BrandLogo
                      size="xl"
                      showText={true}
                      textPosition="bottom"
                      badgeStyle="white-circle"
                    />

                    {/* Current Source Badge */}
                    <div className="mt-2 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                        restaurantInfo.logoType === 'image' && restaurantInfo.logoUrl
                          ? 'bg-emerald-950/80 border-emerald-800 text-emerald-300'
                          : 'bg-amber-950/80 border-amber-800 text-amber-300'
                      }`}>
                        {restaurantInfo.logoType === 'image' && restaurantInfo.logoUrl
                          ? (language === 'ar' ? '📷 صورة مخصصة مرفوعة' : '📷 Custom Uploaded Logo Image')
                          : (language === 'ar' ? '✨ شعار الفيكتور الرسمي الأصلي' : '✨ Official Vector Brand Emblem')}
                      </span>
                    </div>
                  </div>

                  {/* Responsive Sizes Strip */}
                  <div className="pt-2">
                    <span className="text-[11px] font-semibold text-zinc-400 block mb-2">
                      {language === 'ar' ? 'المعاينة بالأحجام المختلفة (جوال / كمبيوتر):' : 'Appearance across different device sizes:'}
                    </span>
                    <div className="flex items-center justify-around bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80">
                      <div className="text-center space-y-1">
                        <BrandLogo size="sm" showText={false} badgeStyle="white-circle" />
                        <span className="text-[10px] text-zinc-500 block">Mobile (sm)</span>
                      </div>
                      <div className="text-center space-y-1">
                        <BrandLogo size="md" showText={false} badgeStyle="white-circle" />
                        <span className="text-[10px] text-zinc-500 block">Navbar (md)</span>
                      </div>
                      <div className="text-center space-y-1">
                        <BrandLogo size="lg" showText={false} badgeStyle="white-circle" />
                        <span className="text-[10px] text-zinc-500 block">Footer (lg)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Upload & Input Controls */}
                <div className="lg:col-span-7 space-y-5">
                  
                  {/* Upload Box */}
                  <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-sm text-white flex items-center gap-2">
                        <Upload className="w-4 h-4 text-emerald-400" />
                        <span>{language === 'ar' ? '1. رفع صورة شعار جديدة من جهازك' : '1. Upload New Logo Image from Device'}</span>
                      </h5>
                      <span className="text-[11px] text-zinc-400">PNG, JPG, SVG, WebP</span>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleLogoFileUpload}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-6 border-2 border-dashed border-zinc-700 hover:border-amber-400 rounded-2xl bg-zinc-950/60 hover:bg-zinc-800/60 text-zinc-300 hover:text-white flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/10 group-hover:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center transition-colors">
                        <Upload className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
                      </div>
                      <span className="text-sm font-bold">
                        {language === 'ar' ? 'انقر لاختيار ملف صورة الشعار' : 'Click to Browse & Select Logo File'}
                      </span>
                      <span className="text-xs text-zinc-500">
                        {language === 'ar' ? 'يتم حفظ الشعار تلقائياً وتحديث الموقع فوراً' : 'Automatically saved to browser storage and updated live'}
                      </span>
                    </button>
                  </div>

                  {/* URL Input Box */}
                  <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-3">
                    <h5 className="font-bold text-sm text-white flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-blue-400" />
                      <span>{language === 'ar' ? '2. أو أدخل رابط صورة الشعار مباشرة (URL)' : '2. Or Enter Image Web Link (URL)'}</span>
                    </h5>
                    
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={customLogoUrlInput}
                        onChange={(e) => setCustomLogoUrlInput(e.target.value)}
                        placeholder="https://example.com/my-restaurant-logo.png"
                        className="flex-1 px-3.5 py-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
                      />
                      <button
                        type="button"
                        onClick={handleApplyLogoUrl}
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm rounded-xl shrink-0 flex items-center gap-1.5 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        <span>{language === 'ar' ? 'تطبيق الرابط' : 'Apply URL'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Reset to Original Vector Logo */}
                  <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl flex items-center justify-between gap-4">
                    <div>
                      <h6 className="text-xs sm:text-sm font-bold text-zinc-200">
                        {language === 'ar' ? '3. العودة للشعار الفيكتور الأصلي' : '3. Restore Official Vector Logo'}
                      </h6>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        {language === 'ar' ? 'استعادة شعار بروستد الصفا عالي الدقة الافتراضي' : 'Switch back to the original crisp vector emblem anytime'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleResetToVectorLogo}
                      className="px-4 py-2 bg-zinc-800 hover:bg-amber-500 hover:text-black text-amber-400 text-xs font-bold rounded-xl border border-zinc-700 hover:border-amber-400 transition-colors flex items-center gap-1.5 shrink-0"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{language === 'ar' ? 'استعادة الافتراضي' : 'Reset to Default'}</span>
                    </button>
                  </div>

                  {/* Pro Design Tips */}
                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs text-amber-200/90 space-y-1">
                    <span className="font-bold block text-amber-400">💡 {language === 'ar' ? 'نصائح لأفضل مظهر للشعار:' : 'Pro Design Tips for Best Logo Quality:'}</span>
                    <ul className="list-disc list-inside space-y-0.5 text-[11px] text-zinc-300">
                      <li>{language === 'ar' ? 'يفضل استخدام صورة مربعة (1:1 Aspect Ratio) بدقة 512x512 بكسل أو أعلى.' : 'Square 1:1 ratio with 512x512px or higher resolution is recommended.'}</li>
                      <li>{language === 'ar' ? 'صيغ PNG بخلفية شفافة أو خلفية بيضاء دائرية تعطي أفضل وضوح.' : 'Transparent PNG or circular white background logos look exceptionally crisp.'}</li>
                    </ul>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* TAB 1: MENU & PRICES */}
          {activeTab === 'menu' && (
            <div className="space-y-5">
              
              {/* Controls Bar: Search, Category Filter, Add Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  {/* Search Bar */}
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={adminSearch}
                      onChange={(e) => setAdminSearch(e.target.value)}
                      placeholder={language === 'ar' ? 'بحث عن صنف لتعديل سعره أو بياناته...' : 'Search item to edit price or details...'}
                      className="w-full pl-9 pr-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  {/* Category Filter */}
                  <select
                    value={adminCatFilter}
                    onChange={(e) => setAdminCatFilter(e.target.value)}
                    className="px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs sm:text-sm text-zinc-300 focus:outline-none focus:border-amber-500"
                  >
                    <option value="all">{language === 'ar' ? 'جميع الأقسام' : 'All Categories'}</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {language === 'ar' ? cat.nameAr : cat.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                {!isAddingItem && !editingItem && (
                  <button
                    onClick={() => setIsAddingItem(true)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black text-xs sm:text-sm font-black shadow-md shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{language === 'ar' ? 'إضافة صنف جديد' : 'Add New Item'}</span>
                  </button>
                )}
              </div>

              {/* Add New Item Form */}
              {isAddingItem && (
                <form onSubmit={handleSaveNewItem} className="p-4 sm:p-5 bg-zinc-900/90 border-2 border-amber-500/80 rounded-2xl space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <h5 className="font-bold text-sm sm:text-base text-yellow-400 flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      <span>{language === 'ar' ? 'إضافة صنف طعام جديد إلى المنيو' : 'Create New Menu Item'}</span>
                    </h5>
                    <button
                      type="button"
                      onClick={() => setIsAddingItem(false)}
                      className="text-xs text-zinc-400 hover:text-white px-2 py-1 bg-zinc-800 rounded-lg"
                    >
                      {language === 'ar' ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Name (English) *</label>
                      <input
                        type="text"
                        required
                        value={newItemDraft.nameEn}
                        onChange={e => setNewItemDraft({ ...newItemDraft, nameEn: e.target.value })}
                        placeholder="e.g. Delicious Broast 4 Pcs"
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Name (Arabic) *</label>
                      <input
                        type="text"
                        required
                        value={newItemDraft.nameAr}
                        onChange={e => setNewItemDraft({ ...newItemDraft, nameAr: e.target.value })}
                        placeholder="مثال: بروست دجاج ٤ قطع"
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Price (SAR) *</label>
                      <input
                        type="number"
                        step="0.5"
                        required
                        value={newItemDraft.price}
                        onChange={e => setNewItemDraft({ ...newItemDraft, price: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs sm:text-sm text-yellow-400 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Category *</label>
                      <select
                        value={newItemDraft.categoryId}
                        onChange={e => setNewItemDraft({ ...newItemDraft, categoryId: e.target.value as CategoryId })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs sm:text-sm"
                      >
                        {categories.map(c => (
                          <option key={c.id} value={c.id}>{c.nameEn} ({c.nameAr})</option>
                        ))}
                      </select>
                    </div>

                    {/* Image Selector */}
                    <div className="sm:col-span-2 space-y-2">
                      <label className="block text-xs font-bold text-zinc-300">Image URL or Quick Presets</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newItemDraft.image}
                          onChange={e => setNewItemDraft({ ...newItemDraft, image: e.target.value })}
                          className="flex-1 px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                        />
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] text-zinc-400 font-semibold">Quick Presets:</span>
                        {PRESET_IMAGES.map((p, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setNewItemDraft({ ...newItemDraft, image: p.url })}
                            className="text-[11px] px-2 py-0.5 rounded bg-zinc-800 hover:bg-amber-500 hover:text-black text-zinc-300 border border-zinc-700 transition-colors"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Description (English)</label>
                      <textarea
                        rows={2}
                        value={newItemDraft.descriptionEn}
                        onChange={e => setNewItemDraft({ ...newItemDraft, descriptionEn: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs resize-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Description (Arabic)</label>
                      <textarea
                        rows={2}
                        value={newItemDraft.descriptionAr}
                        onChange={e => setNewItemDraft({ ...newItemDraft, descriptionAr: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs resize-none"
                      />
                    </div>

                    {/* Calories & Macros */}
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Calories (kcal)</label>
                      <input
                        type="number"
                        value={newItemDraft.calories || ''}
                        onChange={e => setNewItemDraft({ ...newItemDraft, calories: parseInt(e.target.value) || undefined })}
                        placeholder="e.g. 922"
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">Carbs</label>
                        <input
                          type="text"
                          value={newItemDraft.macros?.carbs || ''}
                          onChange={e => setNewItemDraft({
                            ...newItemDraft,
                            macros: { ...(newItemDraft.macros || {}), carbs: e.target.value }
                          })}
                          placeholder="14g"
                          className="w-full px-2 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">Fat</label>
                        <input
                          type="text"
                          value={newItemDraft.macros?.fat || ''}
                          onChange={e => setNewItemDraft({
                            ...newItemDraft,
                            macros: { ...(newItemDraft.macros || {}), fat: e.target.value }
                          })}
                          placeholder="62g"
                          className="w-full px-2 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">Protein</label>
                        <input
                          type="text"
                          value={newItemDraft.macros?.protein || ''}
                          onChange={e => setNewItemDraft({
                            ...newItemDraft,
                            macros: { ...(newItemDraft.macros || {}), protein: e.target.value }
                          })}
                          placeholder="76g"
                          className="w-full px-2 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-6 sm:col-span-2 pt-2">
                      <label className="flex items-center gap-2 text-xs text-zinc-200 font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newItemDraft.isPopular}
                          onChange={e => setNewItemDraft({ ...newItemDraft, isPopular: e.target.checked })}
                          className="rounded text-amber-500"
                        />
                        <span>⭐ Popular Pick</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs text-zinc-200 font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newItemDraft.isSpicy}
                          onChange={e => setNewItemDraft({ ...newItemDraft, isSpicy: e.target.checked })}
                          className="rounded text-red-500"
                        />
                        <span>🔥 Spicy Option</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs text-zinc-200 font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newItemDraft.isAvailable}
                          onChange={e => setNewItemDraft({ ...newItemDraft, isAvailable: e.target.checked })}
                          className="rounded text-emerald-500"
                        />
                        <span>In Stock</span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg transition-colors"
                  >
                    {language === 'ar' ? 'حفظ وإضافة الصنف للمنيو' : 'Save & Publish to Menu'}
                  </button>
                </form>
              )}

              {/* Edit Existing Item Form */}
              {editingItem && (
                <form onSubmit={handleSaveEditingItem} className="p-4 sm:p-5 bg-zinc-900 border-2 border-amber-500 rounded-2xl space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <h5 className="font-bold text-sm sm:text-base text-yellow-400 flex items-center gap-2">
                      <Edit2 className="w-4 h-4" />
                      <span>Editing: {editingItem.nameEn} ({editingItem.nameAr})</span>
                    </h5>
                    <button
                      type="button"
                      onClick={() => setEditingItem(null)}
                      className="text-xs text-zinc-400 hover:text-white px-2 py-1 bg-zinc-800 rounded-lg"
                    >
                      {language === 'ar' ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Name (English)</label>
                      <input
                        type="text"
                        required
                        value={editingItem.nameEn}
                        onChange={e => setEditingItem({ ...editingItem, nameEn: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Name (Arabic)</label>
                      <input
                        type="text"
                        required
                        value={editingItem.nameAr}
                        onChange={e => setEditingItem({ ...editingItem, nameAr: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Price in SAR</label>
                      <input
                        type="number"
                        step="0.5"
                        required
                        value={editingItem.price}
                        onChange={e => setEditingItem({ ...editingItem, price: parseFloat(e.target.value) || 0 })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-yellow-400 font-bold text-xs sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Category</label>
                      <select
                        value={editingItem.categoryId}
                        onChange={e => setEditingItem({ ...editingItem, categoryId: e.target.value as CategoryId })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs sm:text-sm"
                      >
                        {categories.map(c => (
                          <option key={c.id} value={c.id}>{c.nameEn} ({c.nameAr})</option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2 space-y-2">
                      <label className="block text-xs font-bold text-zinc-300">Image URL or Quick Presets</label>
                      <input
                        type="text"
                        value={editingItem.image}
                        onChange={e => setEditingItem({ ...editingItem, image: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                      />
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] text-zinc-400 font-semibold">Quick Presets:</span>
                        {PRESET_IMAGES.map((p, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setEditingItem({ ...editingItem, image: p.url })}
                            className="text-[11px] px-2 py-0.5 rounded bg-zinc-800 hover:bg-amber-500 hover:text-black text-zinc-300 border border-zinc-700 transition-colors"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Description (English)</label>
                      <textarea
                        rows={2}
                        value={editingItem.descriptionEn}
                        onChange={e => setEditingItem({ ...editingItem, descriptionEn: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs resize-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Description (Arabic)</label>
                      <textarea
                        rows={2}
                        value={editingItem.descriptionAr}
                        onChange={e => setEditingItem({ ...editingItem, descriptionAr: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">Calories (kcal)</label>
                      <input
                        type="number"
                        value={editingItem.calories || ''}
                        onChange={e => setEditingItem({ ...editingItem, calories: parseInt(e.target.value) || undefined })}
                        className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">Carbs</label>
                        <input
                          type="text"
                          value={editingItem.macros?.carbs || ''}
                          onChange={e => setEditingItem({
                            ...editingItem,
                            macros: { ...(editingItem.macros || {}), carbs: e.target.value }
                          })}
                          className="w-full px-2 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">Fat</label>
                        <input
                          type="text"
                          value={editingItem.macros?.fat || ''}
                          onChange={e => setEditingItem({
                            ...editingItem,
                            macros: { ...(editingItem.macros || {}), fat: e.target.value }
                          })}
                          className="w-full px-2 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">Protein</label>
                        <input
                          type="text"
                          value={editingItem.macros?.protein || ''}
                          onChange={e => setEditingItem({
                            ...editingItem,
                            macros: { ...(editingItem.macros || {}), protein: e.target.value }
                          })}
                          className="w-full px-2 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-6 sm:col-span-2 pt-2">
                      <label className="flex items-center gap-2 text-xs text-zinc-200 font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingItem.isPopular}
                          onChange={e => setEditingItem({ ...editingItem, isPopular: e.target.checked })}
                          className="rounded text-amber-500"
                        />
                        <span>⭐ Popular Pick</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs text-zinc-200 font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingItem.isSpicy}
                          onChange={e => setEditingItem({ ...editingItem, isSpicy: e.target.checked })}
                          className="rounded text-red-500"
                        />
                        <span>🔥 Spicy</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs text-zinc-200 font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingItem.isAvailable}
                          onChange={e => setEditingItem({ ...editingItem, isAvailable: e.target.checked })}
                          className="rounded text-emerald-500"
                        />
                        <span>In Stock</span>
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black text-xs sm:text-sm font-black rounded-xl shadow-lg transition-colors"
                  >
                    {language === 'ar' ? 'حفظ التعديلات' : 'Save Changes'}
                  </button>
                </form>
              )}

              {/* Items List */}
              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {filteredMenuItems.length === 0 ? (
                  <div className="text-center py-10 bg-zinc-900/50 rounded-2xl border border-zinc-800 text-zinc-400 text-sm">
                    No items match your search.
                  </div>
                ) : (
                  filteredMenuItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-zinc-900/90 border border-zinc-800/90 hover:border-zinc-700 rounded-2xl flex items-center justify-between gap-3 transition-colors"
                    >
                      <img
                        src={item.image}
                        alt={item.nameEn}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-xl object-cover border border-zinc-800 shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h5 className="text-sm font-bold text-white truncate">
                            {item.nameEn}
                          </h5>
                          <span className="text-xs text-zinc-400 truncate">({item.nameAr})</span>
                          {item.isPopular && <span className="text-amber-400 text-xs">⭐</span>}
                          {item.isSpicy && <span className="text-red-400 text-xs">🔥</span>}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                          <span className="text-amber-400 font-bold">{item.price} SAR</span>
                          <span>•</span>
                          <span className="capitalize">{item.categoryId.replace('-', ' ')}</span>
                          {item.calories && (
                            <>
                              <span>•</span>
                              <span>{item.calories} kcal</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {/* Quick Availability Toggle */}
                        <button
                          onClick={() => {
                            toggleItemAvailability(item.id);
                            triggerSuccess();
                          }}
                          className={`p-2 rounded-xl border text-xs flex items-center gap-1 ${
                            item.isAvailable
                              ? 'bg-emerald-950 border-emerald-800 text-emerald-300 hover:bg-emerald-900'
                              : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:bg-zinc-700'
                          }`}
                          title={item.isAvailable ? 'In Stock (Click to mark Sold Out)' : 'Sold Out (Click to enable)'}
                        >
                          {item.isAvailable ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>

                        {/* Edit Button */}
                        <button
                          onClick={() => {
                            setEditingItem(item);
                            setIsAddingItem(false);
                          }}
                          className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700"
                          title="Edit Item"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => {
                            if (confirm(`Delete ${item.nameEn}?`)) {
                              deleteMenuItem(item.id);
                              triggerSuccess();
                            }
                          }}
                          className="p-2 rounded-xl bg-zinc-800 hover:bg-red-900/60 text-zinc-400 hover:text-red-300 border border-zinc-700"
                          title="Delete Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>
          )}

          {/* TAB 2: RESTAURANT INFO (NAP) */}
          {activeTab === 'info' && (
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white">
                {language === 'ar' ? 'بيانات المطعم الأساسية وجهات الاتصال' : 'Restaurant Profile & Contact Info'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Restaurant Name (English)</label>
                  <input
                    type="text"
                    value={restaurantInfo.name}
                    onChange={e => {
                      updateRestaurantInfo({ name: e.target.value });
                      triggerSuccess();
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Restaurant Name (Arabic)</label>
                  <input
                    type="text"
                    value={restaurantInfo.nameAr}
                    onChange={e => {
                      updateRestaurantInfo({ nameAr: e.target.value });
                      triggerSuccess();
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs sm:text-sm font-['Tajawal']"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">WhatsApp Order Number</label>
                  <input
                    type="text"
                    value={restaurantInfo.whatsappNumber}
                    onChange={e => {
                      updateRestaurantInfo({ whatsappNumber: e.target.value });
                      triggerSuccess();
                    }}
                    placeholder="0510410245"
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-emerald-400 font-bold text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Phone Number for Calls</label>
                  <input
                    type="text"
                    value={restaurantInfo.phone}
                    onChange={e => {
                      updateRestaurantInfo({ phone: e.target.value });
                      triggerSuccess();
                    }}
                    placeholder="0510410245"
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-yellow-400 font-bold text-xs sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={restaurantInfo.email}
                    onChange={e => {
                      updateRestaurantInfo({ email: e.target.value });
                      triggerSuccess();
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Google Maps Direct Link</label>
                  <input
                    type="text"
                    value={restaurantInfo.googleMapsUrl}
                    onChange={e => {
                      updateRestaurantInfo({ googleMapsUrl: e.target.value });
                      triggerSuccess();
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Physical Address (English)</label>
                  <input
                    type="text"
                    value={restaurantInfo.address}
                    onChange={e => {
                      updateRestaurantInfo({ address: e.target.value });
                      triggerSuccess();
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Physical Address (Arabic)</label>
                  <input
                    type="text"
                    value={restaurantInfo.addressAr}
                    onChange={e => {
                      updateRestaurantInfo({ addressAr: e.target.value });
                      triggerSuccess();
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs font-['Tajawal']"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Opening Hours (English)</label>
                  <input
                    type="text"
                    value={restaurantInfo.openingHoursEn}
                    onChange={e => {
                      updateRestaurantInfo({ openingHoursEn: e.target.value });
                      triggerSuccess();
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Opening Hours (Arabic)</label>
                  <input
                    type="text"
                    value={restaurantInfo.openingHoursAr}
                    onChange={e => {
                      updateRestaurantInfo({ openingHoursAr: e.target.value });
                      triggerSuccess();
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs font-['Tajawal']"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: HOMEPAGE & HERO */}
          {activeTab === 'homepage' && (
            <div className="space-y-4">
              <h4 className="text-base font-bold text-white">
                {language === 'ar' ? 'إعدادات الواجهة وشريط الإعلانات' : 'Homepage Hero & Announcement Bar'}
              </h4>

              <div className="space-y-4">
                {/* Announcement Bar */}
                <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-200">Top Announcement Banner</span>
                    <label className="flex items-center gap-2 text-xs text-amber-400 font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={homepage.showAnnouncement}
                        onChange={e => {
                          updateHomepage({ showAnnouncement: e.target.checked });
                          triggerSuccess();
                        }}
                      />
                      <span>Show Announcement</span>
                    </label>
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Announcement Text (English)</label>
                    <input
                      type="text"
                      value={homepage.announcementTextEn}
                      onChange={e => {
                        updateHomepage({ announcementTextEn: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1">Announcement Text (Arabic)</label>
                    <input
                      type="text"
                      value={homepage.announcementTextAr}
                      onChange={e => {
                        updateHomepage({ announcementTextAr: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-800 border border-zinc-700 text-white text-xs"
                    />
                  </div>
                </div>

                {/* Hero Headlines */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Hero Heading (English)</label>
                    <input
                      type="text"
                      value={homepage.heroHeadingEn}
                      onChange={e => {
                        updateHomepage({ heroHeadingEn: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Hero Heading (Arabic)</label>
                    <input
                      type="text"
                      value={homepage.heroHeadingAr}
                      onChange={e => {
                        updateHomepage({ heroHeadingAr: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Hero Subheading (English)</label>
                    <textarea
                      rows={2}
                      value={homepage.heroSubheadingEn}
                      onChange={e => {
                        updateHomepage({ heroSubheadingEn: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs resize-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Hero Subheading (Arabic)</label>
                    <textarea
                      rows={2}
                      value={homepage.heroSubheadingAr}
                      onChange={e => {
                        updateHomepage({ heroSubheadingAr: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-xs resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: ABOUT & STORY */}
          {activeTab === 'about' && (
            <div className="space-y-8">
              {/* Header Info */}
              <div className="border-b border-zinc-800 pb-4">
                <h4 className="text-base font-black text-white flex items-center gap-2">
                  <Info className="w-5 h-5 text-amber-400" />
                  <span>{language === 'ar' ? 'تخصيص قصة المطعم والمسيرة وعن الصفا' : 'About Broast Al Safa, Story & Journey'}</span>
                </h4>
                <p className="text-xs text-zinc-400 mt-1">
                  {language === 'ar'
                    ? 'تحكم في نصوص قسم "عن الصفا"، صورة واجهة المحل، ركائز الجودة، وسنوات الخبرة، والمحطات الزمنية لقصة المطعم.'
                    : 'Customize about section texts, shop exterior photo, quality values, experience years, and story timeline milestones.'}
                </p>
              </div>

              {/* 1. About Broast Al Safa Core Info */}
              <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h5 className="text-sm font-bold text-yellow-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>{language === 'ar' ? '١. بيانات قسم "عن بروستد الصفا"' : '1. "About Broast Al Safa" Main Section'}</span>
                  </h5>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Section Title (English)</label>
                    <input
                      type="text"
                      value={about.titleEn}
                      onChange={e => {
                        updateAbout({ titleEn: e.target.value });
                        triggerSuccess();
                      }}
                      placeholder="e.g. 5 Years of Serving Crispy Golden Broast"
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Section Title (Arabic)</label>
                    <input
                      type="text"
                      value={about.titleAr}
                      onChange={e => {
                        updateAbout({ titleAr: e.target.value });
                        triggerSuccess();
                      }}
                      placeholder="مثال: ٥ سنوات من تقديم أشهى بروستد مقرمش"
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs font-['Tajawal']"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">About Description (English)</label>
                    <textarea
                      rows={4}
                      value={about.descriptionEn}
                      onChange={e => {
                        updateAbout({ descriptionEn: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">About Description (Arabic)</label>
                    <textarea
                      rows={4}
                      value={about.descriptionAr}
                      onChange={e => {
                        updateAbout({ descriptionAr: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs resize-none font-['Tajawal']"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">
                      {language === 'ar' ? 'سنوات الخبرة (تظهر في الشارة العائمة)' : 'Experience Years (Shown on floating badge)'}
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="1"
                        max="50"
                        value={about.experienceYears || 5}
                        onChange={e => {
                          updateAbout({ experienceYears: parseInt(e.target.value) || 5 });
                          triggerSuccess();
                        }}
                        className="w-28 px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-yellow-400 font-black text-sm"
                      />
                      <span className="text-xs text-zinc-400 font-semibold">
                        Preview: <strong className="text-white">{about.experienceYears || 5}+ Years of Excellence</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Shop Photo Customization */}
                <div className="mt-4 pt-4 border-t border-zinc-800">
                  <label className="block text-xs font-bold text-zinc-300 mb-2">
                    {language === 'ar' ? 'صورة واجهة ومبنى المطعم' : 'Restaurant Exterior / Shop Photo'}
                  </label>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* Live Preview */}
                    <div className="lg:col-span-4">
                      <div className="relative rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-950 aspect-[4/3] shadow-md">
                        <img
                          src={about.shopPhoto}
                          alt="Broast Al Safa Shop"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-2 left-2 bg-black/80 backdrop-blur-sm border border-zinc-700 px-2 py-1 rounded-lg text-[10px] text-yellow-400 font-bold">
                          {about.experienceYears || 5}+ Years Badge
                        </div>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="lg:col-span-8 space-y-3">
                      {/* File upload input hidden */}
                      <input
                        type="file"
                        ref={aboutFileInputRef}
                        onChange={handleAboutShopFileUpload}
                        accept="image/png, image/jpeg, image/webp"
                        className="hidden"
                      />

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => aboutFileInputRef.current?.click()}
                          className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-sm"
                        >
                          <Upload className="w-4 h-4" />
                          <span>{language === 'ar' ? 'رفع صورة من جهازك' : 'Upload Shop Photo from Device'}</span>
                        </button>
                      </div>

                      {/* Custom URL Input */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={aboutShopUrlInput}
                          onChange={e => setAboutShopUrlInput(e.target.value)}
                          placeholder="Or paste an image URL (https://...)"
                          className="flex-1 px-3 py-2 bg-zinc-950 border border-zinc-700 rounded-xl text-white text-xs"
                        />
                        <button
                          type="button"
                          onClick={handleApplyAboutShopUrl}
                          className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl border border-zinc-600"
                        >
                          {language === 'ar' ? 'تطبيق الرابط' : 'Apply URL'}
                        </button>
                      </div>

                      {/* Presets */}
                      <div>
                        <span className="text-[11px] text-zinc-400 block mb-1.5 font-semibold">
                          {language === 'ar' ? 'أو اختر من الصور الجاهزة:' : 'Or pick from presets:'}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            { label: 'Storefront Night Photo', url: shopExteriorImage },
                            { label: 'Hero Feast Platter', url: heroImage },
                            { label: 'Broasted Chicken Meal', url: broastMealImage },
                            { label: 'Modern Dining', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80' }
                          ].map((preset, pIdx) => (
                            <button
                              key={pIdx}
                              type="button"
                              onClick={() => {
                                updateAbout({ shopPhoto: preset.url });
                                setAboutShopUrlInput(preset.url);
                                triggerSuccess();
                              }}
                              className="px-2.5 py-1 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 text-[11px] font-semibold rounded-lg border border-zinc-700 flex items-center gap-1.5"
                            >
                              <Camera className="w-3 h-3 text-amber-400" />
                              <span>{preset.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Core Quality Commitments & Values */}
              <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5 space-y-4">
                <h5 className="text-sm font-bold text-yellow-400 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>{language === 'ar' ? '٢. ركائز الجودة والالتزام (٣ نقاط مميزة)' : '2. Core Quality Commitments & Highlights'}</span>
                </h5>
                <p className="text-xs text-zinc-400">
                  {language === 'ar'
                    ? 'تظهر هذه النقاط الثلاث بجانب صورة المحل لتوضح مميزات بروستد الصفا للزبائن.'
                    : 'These 3 quality highlights appear alongside the restaurant image to highlight fresh preparation and unique spice blend.'}
                </p>

                <div className="space-y-4">
                  {(about.values && about.values.length > 0 ? about.values : [
                    {
                      id: 'val-1',
                      titleEn: 'Fresh Daily Preparation',
                      titleAr: 'تحضير وقلي طازج',
                      descEn: 'Never pre-cooked or frozen meals. Every piece of chicken is marinated in signature spices and fried fresh to order.',
                      descAr: 'لا نستخدم وجبات مسبقة القلي؛ كل قطعة دجاج يتم تتبيلها وقليها فور طلبك لتبقى ساخنة ومقرمشة.'
                    },
                    {
                      id: 'val-2',
                      titleEn: 'Signature Spice Blend',
                      titleAr: 'خلطة التوابل الخاصة',
                      descEn: 'Our proprietary blend of aromatic herbs and spices creates a distinct, deeply satisfying flavor profile.',
                      descAr: 'توليفة حصرية وسرية من البهارات والأعشاب تمنح بروستد الصفا طابعه الفريد ومذاقه الأصيل.'
                    },
                    {
                      id: 'val-3',
                      titleEn: 'Serving Al Khobar Community',
                      titleAr: 'خدمة مجتمع الخبر',
                      descEn: '5 years of proudly serving families, workers, and foodies in Al Khobar Al Janubiyah with warm hospitality.',
                      descAr: '5 سنوات من الفخر بخدمة العائلات والأفراد في الخبر الجنوبية بحسن الضيافة وجودة لا تتبدل.'
                    }
                  ]).map((val, vIdx) => (
                    <div key={val.id || vIdx} className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                        <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-[10px] text-yellow-400">
                          {vIdx + 1}
                        </span>
                        <span>{val.titleEn || `Value #${vIdx + 1}`}</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Title (English)</label>
                          <input
                            type="text"
                            value={val.titleEn}
                            onChange={e => {
                              const currentVals = about.values && about.values.length > 0 ? [...about.values] : [
                                { id: 'val-1', titleEn: 'Fresh Daily Preparation', titleAr: 'تحضير وقلي طازج', descEn: 'Never pre-cooked or frozen meals. Every piece of chicken is marinated in signature spices and fried fresh to order.', descAr: 'لا نستخدم وجبات مسبقة القلي؛ كل قطعة دجاج يتم تتبيلها وقليها فور طلبك لتبقى ساخنة ومقرمشة.' },
                                { id: 'val-2', titleEn: 'Signature Spice Blend', titleAr: 'خلطة التوابل الخاصة', descEn: 'Our proprietary blend of aromatic herbs and spices creates a distinct, deeply satisfying flavor profile.', descAr: 'توليفة حصرية وسرية من البهارات والأعشاب تمنح بروستد الصفا طابعه الفريد ومذاقه الأصيل.' },
                                { id: 'val-3', titleEn: 'Serving Al Khobar Community', titleAr: 'خدمة مجتمع الخبر', descEn: '5 years of proudly serving families, workers, and foodies in Al Khobar Al Janubiyah with warm hospitality.', descAr: '5 سنوات من الفخر بخدمة العائلات والأفراد في الخبر الجنوبية بحسن الضيافة وجودة لا تتبدل.' }
                              ];
                              currentVals[vIdx] = { ...currentVals[vIdx], titleEn: e.target.value };
                              updateAbout({ values: currentVals });
                              triggerSuccess();
                            }}
                            className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Title (Arabic)</label>
                          <input
                            type="text"
                            value={val.titleAr}
                            onChange={e => {
                              const currentVals = about.values && about.values.length > 0 ? [...about.values] : [
                                { id: 'val-1', titleEn: 'Fresh Daily Preparation', titleAr: 'تحضير وقلي طازج', descEn: 'Never pre-cooked or frozen meals. Every piece of chicken is marinated in signature spices and fried fresh to order.', descAr: 'لا نستخدم وجبات مسبقة القلي؛ كل قطعة دجاج يتم تتبيلها وقليها فور طلبك لتبقى ساخنة ومقرمشة.' },
                                { id: 'val-2', titleEn: 'Signature Spice Blend', titleAr: 'خلطة التوابل الخاصة', descEn: 'Our proprietary blend of aromatic herbs and spices creates a distinct, deeply satisfying flavor profile.', descAr: 'توليفة حصرية وسرية من البهارات والأعشاب تمنح بروستد الصفا طابعه الفريد ومذاقه الأصيل.' },
                                { id: 'val-3', titleEn: 'Serving Al Khobar Community', titleAr: 'خدمة مجتمع الخبر', descEn: '5 years of proudly serving families, workers, and foodies in Al Khobar Al Janubiyah with warm hospitality.', descAr: '5 سنوات من الفخر بخدمة العائلات والأفراد في الخبر الجنوبية بحسن الضيافة وجودة لا تتبدل.' }
                              ];
                              currentVals[vIdx] = { ...currentVals[vIdx], titleAr: e.target.value };
                              updateAbout({ values: currentVals });
                              triggerSuccess();
                            }}
                            className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs font-['Tajawal']"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Description (English)</label>
                          <textarea
                            rows={2}
                            value={val.descEn}
                            onChange={e => {
                              const currentVals = about.values && about.values.length > 0 ? [...about.values] : [
                                { id: 'val-1', titleEn: 'Fresh Daily Preparation', titleAr: 'تحضير وقلي طازج', descEn: 'Never pre-cooked or frozen meals. Every piece of chicken is marinated in signature spices and fried fresh to order.', descAr: 'لا نستخدم وجبات مسبقة القلي؛ كل قطعة دجاج يتم تتبيلها وقليها فور طلبك لتبقى ساخنة ومقرمشة.' },
                                { id: 'val-2', titleEn: 'Signature Spice Blend', titleAr: 'خلطة التوابل الخاصة', descEn: 'Our proprietary blend of aromatic herbs and spices creates a distinct, deeply satisfying flavor profile.', descAr: 'توليفة حصرية وسرية من البهارات والأعشاب تمنح بروستد الصفا طابعه الفريد ومذاقه الأصيل.' },
                                { id: 'val-3', titleEn: 'Serving Al Khobar Community', titleAr: 'خدمة مجتمع الخبر', descEn: '5 years of proudly serving families, workers, and foodies in Al Khobar Al Janubiyah with warm hospitality.', descAr: '5 سنوات من الفخر بخدمة العائلات والأفراد في الخبر الجنوبية بحسن الضيافة وجودة لا تتبدل.' }
                              ];
                              currentVals[vIdx] = { ...currentVals[vIdx], descEn: e.target.value };
                              updateAbout({ values: currentVals });
                              triggerSuccess();
                            }}
                            className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs resize-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Description (Arabic)</label>
                          <textarea
                            rows={2}
                            value={val.descAr}
                            onChange={e => {
                              const currentVals = about.values && about.values.length > 0 ? [...about.values] : [
                                { id: 'val-1', titleEn: 'Fresh Daily Preparation', titleAr: 'تحضير وقلي طازج', descEn: 'Never pre-cooked or frozen meals. Every piece of chicken is marinated in signature spices and fried fresh to order.', descAr: 'لا نستخدم وجبات مسبقة القلي؛ كل قطعة دجاج يتم تتبيلها وقليها فور طلبك لتبقى ساخنة ومقرمشة.' },
                                { id: 'val-2', titleEn: 'Signature Spice Blend', titleAr: 'خلطة التوابل الخاصة', descEn: 'Our proprietary blend of aromatic herbs and spices creates a distinct, deeply satisfying flavor profile.', descAr: 'توليفة حصرية وسرية من البهارات والأعشاب تمنح بروستد الصفا طابعه الفريد ومذاقه الأصيل.' },
                                { id: 'val-3', titleEn: 'Serving Al Khobar Community', titleAr: 'خدمة مجتمع الخبر', descEn: '5 years of proudly serving families, workers, and foodies in Al Khobar Al Janubiyah with warm hospitality.', descAr: '5 سنوات من الفخر بخدمة العائلات والأفراد في الخبر الجنوبية بحسن الضيافة وجودة لا تتبدل.' }
                              ];
                              currentVals[vIdx] = { ...currentVals[vIdx], descAr: e.target.value };
                              updateAbout({ values: currentVals });
                              triggerSuccess();
                            }}
                            className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs resize-none font-['Tajawal']"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Our Story & Journey Headings + Narrative */}
              <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5 space-y-4">
                <h5 className="text-sm font-bold text-yellow-400 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>{language === 'ar' ? '٣. نصوص قسم "مسيرتنا وقصتنا"' : '3. "Our Story & Journey" Headings'}</span>
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Story Subheading (English)</label>
                    <input
                      type="text"
                      value={about.storyHeadingEn}
                      onChange={e => {
                        updateAbout({ storyHeadingEn: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Story Subheading (Arabic)</label>
                    <input
                      type="text"
                      value={about.storyHeadingAr}
                      onChange={e => {
                        updateAbout({ storyHeadingAr: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs font-['Tajawal']"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Detailed Story Text (English)</label>
                    <textarea
                      rows={3}
                      value={about.storyTextEn}
                      onChange={e => {
                        updateAbout({ storyTextEn: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Detailed Story Text (Arabic)</label>
                    <textarea
                      rows={3}
                      value={about.storyTextAr}
                      onChange={e => {
                        updateAbout({ storyTextAr: e.target.value });
                        triggerSuccess();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs resize-none font-['Tajawal']"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Timeline Milestones Manager */}
              <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="text-sm font-bold text-yellow-400 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-amber-400" />
                      <span>{language === 'ar' ? '٤. المحطات الزمنية لقصة المطعم' : '4. Timeline Journey Milestones'}</span>
                    </h5>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {language === 'ar' ? 'أضف أو عدل أو احذف المحطات والسنوات في قصة النجاح' : 'Add, edit, or remove timeline milestones shown in the story journey cards.'}
                    </p>
                  </div>

                  {!isAddingMilestone && editingMilestoneIdx === null && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingMilestone(true);
                        setMilestoneDraft({
                          year: '2026',
                          titleEn: '',
                          titleAr: '',
                          descriptionEn: '',
                          descriptionAr: ''
                        });
                      }}
                      className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{language === 'ar' ? 'إضافة محطة' : 'Add Milestone'}</span>
                    </button>
                  )}
                </div>

                {/* Add / Edit Milestone Form Modal / Inline */}
                {(isAddingMilestone || editingMilestoneIdx !== null) && (
                  <form onSubmit={handleSaveMilestone} className="p-4 bg-zinc-950 border-2 border-amber-500/40 rounded-xl space-y-3">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                      <span className="text-xs font-bold text-yellow-400 flex items-center gap-1.5">
                        <Edit2 className="w-3.5 h-3.5" />
                        {editingMilestoneIdx !== null
                          ? (language === 'ar' ? 'تعديل المحطة الزمنية' : 'Edit Milestone')
                          : (language === 'ar' ? 'إضافة محطة زمنية جديدة' : 'Add New Milestone')}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingMilestone(false);
                          setEditingMilestoneIdx(null);
                        }}
                        className="text-zinc-400 hover:text-white text-xs"
                      >
                        {language === 'ar' ? 'إلغاء' : 'Cancel'}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">Year / السنة</label>
                        <input
                          type="text"
                          required
                          value={milestoneDraft.year}
                          onChange={e => setMilestoneDraft({ ...milestoneDraft, year: e.target.value })}
                          placeholder="e.g. 2021"
                          className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-yellow-400 font-bold text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">Title (English)</label>
                        <input
                          type="text"
                          required
                          value={milestoneDraft.titleEn}
                          onChange={e => setMilestoneDraft({ ...milestoneDraft, titleEn: e.target.value })}
                          placeholder="e.g. Foundation in Al Khobar"
                          className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1">Title (Arabic)</label>
                        <input
                          type="text"
                          required
                          value={milestoneDraft.titleAr}
                          onChange={e => setMilestoneDraft({ ...milestoneDraft, titleAr: e.target.value })}
                          placeholder="مثال: البداية في الخبر الجنوبية"
                          className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs font-['Tajawal']"
                        />
                      </div>

                      <div className="sm:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-bold text-zinc-400 mb-1">Description (English)</label>
                          <textarea
                            rows={2}
                            required
                            value={milestoneDraft.descriptionEn}
                            onChange={e => setMilestoneDraft({ ...milestoneDraft, descriptionEn: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs resize-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-zinc-400 mb-1">Description (Arabic)</label>
                          <textarea
                            rows={2}
                            required
                            value={milestoneDraft.descriptionAr}
                            onChange={e => setMilestoneDraft({ ...milestoneDraft, descriptionAr: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-white text-xs resize-none font-['Tajawal']"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingMilestone(false);
                          setEditingMilestoneIdx(null);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs font-bold"
                      >
                        {language === 'ar' ? 'إلغاء' : 'Cancel'}
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-black flex items-center gap-1"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{language === 'ar' ? 'حفظ المحطة' : 'Save Milestone'}</span>
                      </button>
                    </div>
                  </form>
                )}

                {/* Milestone Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {milestones.map((m, idx) => (
                    <div
                      key={idx}
                      className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between group hover:border-zinc-700 transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-yellow-400 font-black text-xs">
                            {m.year}
                          </span>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingMilestoneIdx(idx);
                                setMilestoneDraft({ ...m });
                                setIsAddingMilestone(false);
                              }}
                              className="p-1.5 text-zinc-400 hover:text-amber-400 hover:bg-zinc-900 rounded-md transition-colors"
                              title="Edit milestone"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm(`Delete milestone "${m.year}"?`)) {
                                  deleteMilestone(idx);
                                  triggerSuccess();
                                }
                              }}
                              className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-zinc-900 rounded-md transition-colors"
                              title="Delete milestone"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <h6 className="text-xs font-bold text-white">
                            {language === 'ar' ? m.titleAr : m.titleEn}
                          </h6>
                          <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                            {language === 'ar' ? m.descriptionAr : m.descriptionEn}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: FOOD & RESTAURANT GALLERY */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                <div>
                  <h4 className="text-base font-black text-white flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-amber-400" />
                    <span>{language === 'ar' ? 'إدارة معرض الصور (الأطباق وأجواء المطعم)' : 'Food & Restaurant Gallery Manager'}</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-yellow-400 font-bold border border-amber-500/40">
                      {galleryItems.length} {language === 'ar' ? 'صور' : 'Photos'}
                    </span>
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1">
                    {language === 'ar'
                      ? 'أضف صور أطباق جديدة، أو صور من داخل وخارج المحل، وحدد تصنيفها وعناوينها باللغتين العربية والإنجليزية.'
                      : 'Upload and organize food photos, restaurant ambience, and drinks displayed in the visual gallery section.'}
                  </p>
                </div>

                {!isAddingGalleryItem && !editingGalleryItem && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingGalleryItem(true);
                      setNewGalleryDraft({
                        title: '',
                        titleAr: '',
                        image: heroImage,
                        category: 'Food'
                      });
                    }}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-black text-xs rounded-xl flex items-center gap-2 shadow-md shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{language === 'ar' ? 'إضافة صورة للمعرض' : 'Add Gallery Photo'}</span>
                  </button>
                )}
              </div>

              {/* Add New Gallery Item Drawer / Form */}
              {isAddingGalleryItem && (
                <form onSubmit={handleSaveNewGalleryItem} className="bg-zinc-900 border-2 border-amber-500/50 rounded-2xl p-5 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <h5 className="text-sm font-black text-yellow-400 flex items-center gap-2">
                      <Plus className="w-4 h-4 text-amber-400" />
                      <span>{language === 'ar' ? 'إضافة صورة جديدة للمعرض' : 'Add New Photo to Gallery'}</span>
                    </h5>
                    <button
                      type="button"
                      onClick={() => setIsAddingGalleryItem(false)}
                      className="p-1 text-zinc-400 hover:text-white rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Image Upload & Preview */}
                    <div className="lg:col-span-5 space-y-3">
                      <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-700 shadow-md">
                        <img
                          src={newGalleryDraft.image}
                          alt="Preview"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 rounded-lg text-[10px] text-white font-bold">
                          {newGalleryDraft.category}
                        </div>
                      </div>

                      {/* Hidden file input */}
                      <input
                        type="file"
                        ref={galleryFileInputRef}
                        onChange={e => handleGalleryFileUpload(e, false)}
                        accept="image/png, image/jpeg, image/webp"
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => galleryFileInputRef.current?.click()}
                        className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 border border-zinc-600"
                      >
                        <Upload className="w-4 h-4 text-amber-400" />
                        <span>{language === 'ar' ? 'رفع صورة من جهازك' : 'Upload File from Device'}</span>
                      </button>

                      {/* Image URL Input */}
                      <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Image URL</label>
                        <input
                          type="text"
                          value={newGalleryDraft.image}
                          onChange={e => setNewGalleryDraft({ ...newGalleryDraft, image: e.target.value })}
                          placeholder="https://..."
                          className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-white text-xs"
                        />
                      </div>

                      {/* Presets */}
                      <div>
                        <span className="text-[10px] text-zinc-400 font-bold block mb-1">Quick Food Presets:</span>
                        <div className="flex flex-wrap gap-1">
                          {PRESET_IMAGES.slice(0, 8).map((preset, pIdx) => (
                            <button
                              key={pIdx}
                              type="button"
                              onClick={() => setNewGalleryDraft(prev => ({ ...prev, image: preset.url }))}
                              className="px-2 py-0.5 bg-zinc-800 hover:bg-zinc-700 text-[10px] text-zinc-300 rounded border border-zinc-700"
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Metadata & Titles */}
                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-zinc-300 mb-1">Category / التصنيف</label>
                        <select
                          value={newGalleryDraft.category}
                          onChange={e => setNewGalleryDraft({ ...newGalleryDraft, category: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs font-bold"
                        >
                          <option value="Food">Food (الأطباق والوجبات)</option>
                          <option value="Restaurant">Restaurant (المطعم والديكور)</option>
                          <option value="Drinks">Drinks (المشروبات)</option>
                          <option value="Special">Special Moments (لحظات مميزة)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-zinc-300 mb-1">Title (English) *</label>
                        <input
                          type="text"
                          required
                          value={newGalleryDraft.title}
                          onChange={e => setNewGalleryDraft({ ...newGalleryDraft, title: e.target.value })}
                          placeholder="e.g. 4-Piece Crispy Broasted Meal with Fries"
                          className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-zinc-300 mb-1">Title (Arabic) *</label>
                        <input
                          type="text"
                          required
                          value={newGalleryDraft.titleAr}
                          onChange={e => setNewGalleryDraft({ ...newGalleryDraft, titleAr: e.target.value })}
                          placeholder="مثال: وجبة بروستد ٤ قطع مقرمشة مع بطاطس وثومية"
                          className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs font-['Tajawal']"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-4">
                        <button
                          type="button"
                          onClick={() => setIsAddingGalleryItem(false)}
                          className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold"
                        >
                          {language === 'ar' ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-black flex items-center gap-1.5 shadow-md"
                        >
                          <Save className="w-4 h-4" />
                          <span>{language === 'ar' ? 'إضافة إلى المعرض' : 'Add to Gallery'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {/* Edit Gallery Item Modal */}
              {editingGalleryItem && (
                <form onSubmit={handleSaveEditingGalleryItem} className="bg-zinc-900 border-2 border-amber-500/50 rounded-2xl p-5 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <h5 className="text-sm font-black text-yellow-400 flex items-center gap-2">
                      <Edit2 className="w-4 h-4 text-amber-400" />
                      <span>{language === 'ar' ? 'تعديل صورة المعرض' : 'Edit Gallery Photo'}</span>
                    </h5>
                    <button
                      type="button"
                      onClick={() => setEditingGalleryItem(null)}
                      className="p-1 text-zinc-400 hover:text-white rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Image Upload & Preview */}
                    <div className="lg:col-span-5 space-y-3">
                      <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-700 shadow-md">
                        <img
                          src={editingGalleryItem.image}
                          alt="Preview"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 rounded-lg text-[10px] text-white font-bold">
                          {editingGalleryItem.category}
                        </div>
                      </div>

                      {/* Hidden file input */}
                      <input
                        type="file"
                        ref={editGalleryFileInputRef}
                        onChange={e => handleGalleryFileUpload(e, true)}
                        accept="image/png, image/jpeg, image/webp"
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => editGalleryFileInputRef.current?.click()}
                        className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 border border-zinc-600"
                      >
                        <Upload className="w-4 h-4 text-amber-400" />
                        <span>{language === 'ar' ? 'تغيير الصورة من جهازك' : 'Upload Replacement Photo'}</span>
                      </button>

                      <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Image URL</label>
                        <input
                          type="text"
                          value={editingGalleryItem.image}
                          onChange={e => setEditingGalleryItem({ ...editingGalleryItem, image: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-700 text-white text-xs"
                        />
                      </div>
                    </div>

                    {/* Metadata & Titles */}
                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-zinc-300 mb-1">Category / التصنيف</label>
                        <select
                          value={editingGalleryItem.category}
                          onChange={e => setEditingGalleryItem({ ...editingGalleryItem, category: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs font-bold"
                        >
                          <option value="Food">Food (الأطباق والوجبات)</option>
                          <option value="Restaurant">Restaurant (المطعم والديكور)</option>
                          <option value="Drinks">Drinks (المشروبات)</option>
                          <option value="Special">Special Moments (لحظات مميزة)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-zinc-300 mb-1">Title (English) *</label>
                        <input
                          type="text"
                          required
                          value={editingGalleryItem.title}
                          onChange={e => setEditingGalleryItem({ ...editingGalleryItem, title: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-zinc-300 mb-1">Title (Arabic) *</label>
                        <input
                          type="text"
                          required
                          value={editingGalleryItem.titleAr}
                          onChange={e => setEditingGalleryItem({ ...editingGalleryItem, titleAr: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-xs font-['Tajawal']"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-4">
                        <button
                          type="button"
                          onClick={() => setEditingGalleryItem(null)}
                          className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold"
                        >
                          {language === 'ar' ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-black flex items-center gap-1.5 shadow-md"
                        >
                          <Save className="w-4 h-4" />
                          <span>{language === 'ar' ? 'حفظ التعديلات' : 'Save Changes'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {/* Gallery Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {uniqueGalleryCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setGalleryCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors shrink-0 ${
                      galleryCategoryFilter === cat
                        ? 'bg-amber-500 text-black font-black'
                        : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Photos Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {filteredGalleryList.map(item => (
                  <div
                    key={item.id}
                    className="relative group rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-md flex flex-col justify-between"
                  >
                    <div className="aspect-square relative overflow-hidden bg-zinc-900">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-sm text-[10px] text-amber-400 font-bold border border-zinc-700">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-3 bg-zinc-900/90 border-t border-zinc-800 space-y-2">
                      <div>
                        <div className="text-xs font-bold text-white line-clamp-1">
                          {language === 'ar' ? item.titleAr : item.title}
                        </div>
                        <div className="text-[10px] text-zinc-400 line-clamp-1 font-['Tajawal']">
                          {language === 'ar' ? item.title : item.titleAr}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-zinc-800/60">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingGalleryItem(item);
                            setIsAddingGalleryItem(false);
                          }}
                          className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-bold flex items-center gap-1 transition-colors"
                        >
                          <Edit2 className="w-3 h-3 text-amber-400" />
                          <span>{language === 'ar' ? 'تعديل' : 'Edit'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Delete gallery photo "${item.title}"?`)) {
                              deleteGalleryItem(item.id);
                              triggerSuccess();
                            }
                          }}
                          className="p-1 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors"
                          title="Delete photo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: BACKUP & RESTORE */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-bold text-white">
                  {language === 'ar' ? 'النسخ الاحتياطي واستعادة البيانات' : 'Data Backup & Restore'}
                </h4>
                <p className="text-xs text-zinc-400 mt-1">
                  {language === 'ar'
                    ? 'احفظ نسخة من بيانات المطعم والمنيو بصيغة JSON أو استرجع نسخة محفوظة سابقة.'
                    : 'Export all your menu items, prices and restaurant profile as a JSON file, or restore from a backup.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Export Backup */}
                <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                    <Download className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h5 className="font-bold text-sm text-white">
                    {language === 'ar' ? 'تصدير نسخة احتياطية' : 'Download Backup File'}
                  </h5>
                  <p className="text-xs text-zinc-400">
                    Save a full backup copy of all 45 menu items, prices, and customized texts to your computer.
                  </p>
                  <button
                    onClick={handleDownloadBackup}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download JSON Backup</span>
                  </button>
                </div>

                {/* Import Backup */}
                <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                    <Upload className="w-5 h-5 text-blue-400" />
                  </div>
                  <h5 className="font-bold text-sm text-white">
                    {language === 'ar' ? 'استيراد نسخة احتياطية' : 'Import & Restore Backup'}
                  </h5>
                  <p className="text-xs text-zinc-400">
                    Upload a previously exported JSON backup file to instantly restore all menu items and settings.
                  </p>
                  <label className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4 text-blue-400" />
                    <span>Choose JSON Backup File</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportFile}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Reset to Factory Defaults */}
              <div className="p-4 bg-red-950/40 border border-red-900/60 rounded-2xl flex items-center justify-between gap-4">
                <div>
                  <h5 className="text-xs sm:text-sm font-bold text-red-300">
                    {language === 'ar' ? 'إعادة ضبط المنيو والأسعار للقيم الأصلية' : 'Reset to Default Menu Data'}
                  </h5>
                  <p className="text-[11px] text-zinc-400">
                    Restore the official 45 printed menu items and original pricing.
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to reset all menu data and prices to defaults?')) {
                      resetToDefaults();
                      triggerSuccess();
                    }
                  }}
                  className="px-3 py-2 bg-red-900/80 hover:bg-red-800 text-red-200 text-xs font-bold rounded-xl shrink-0"
                >
                  Reset Defaults
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
