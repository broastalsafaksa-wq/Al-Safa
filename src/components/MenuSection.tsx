import React, { useState, useMemo } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { MenuItem, CategoryId } from '../types';
import {
  MessageCircle,
  ShoppingBag,
  Flame,
  Sparkles,
  Download,
  Search,
  Drumstick,
  UtensilsCrossed,
  Coffee,
  Fish,
  CheckCircle2,
  Filter
} from 'lucide-react';

export const MenuSection: React.FC = () => {
  const {
    menuItems,
    categories,
    language,
    getItemOrderWhatsAppUrl,
    addToCart,
    setSelectedItemForModal,
    setIsMenuDownloadOpen
  } = useRestaurant();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlySpicy, setOnlySpicy] = useState<boolean>(false);
  const [onlyPopular, setOnlyPopular] = useState<boolean>(false);

  // Filter items
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      // Category match
      if (selectedCategory !== 'all' && item.categoryId !== selectedCategory) {
        return false;
      }
      // Spicy filter
      if (onlySpicy && !item.isSpicy) {
        return false;
      }
      // Popular filter
      if (onlyPopular && !item.isPopular) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesEn = item.nameEn.toLowerCase().includes(q) || item.descriptionEn.toLowerCase().includes(q);
        const matchesAr = item.nameAr.toLowerCase().includes(q) || item.descriptionAr.toLowerCase().includes(q);
        if (!matchesEn && !matchesAr) {
          return false;
        }
      }
      return true;
    });
  }, [menuItems, selectedCategory, searchQuery, onlySpicy, onlyPopular]);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Drumstick':
        return Drumstick;
      case 'Flame':
        return Flame;
      case 'UtensilsCrossed':
        return UtensilsCrossed;
      case 'Fish':
        return Fish;
      case 'Sparkles':
        return Sparkles;
      case 'Coffee':
        return Coffee;
      default:
        return Drumstick;
    }
  };

  return (
    <section id="menu" className="py-24 bg-[#141417] border-t border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/80 border border-red-800/60 text-red-400 text-xs font-bold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 fill-current" />
            <span>{language === 'ar' ? 'منيو بروستد الصفا' : 'Broast Al Safa Menu'}</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            {language === 'ar' ? 'قائمة الطعام' : 'Our Menu'}
          </h2>

          <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-400 to-[#D9480F]">
            {language === 'ar' ? 'مقلي طازج، نكهة قوية وقرمشة لا تقاوم' : 'Freshly Fried, Bold & Loaded.'}
          </p>

          <p className="text-sm text-zinc-400">
            {language === 'ar'
              ? 'الأسعار بالريال السعودي (SAR). قد يختلف التوفر — تواصل معنا عبر الواتساب للتأكيد.'
              : 'Prices in SAR. Availability may vary — WhatsApp us to confirm.'}
          </p>

          {/* Download Menu CTA Button */}
          <div className="pt-2">
            <button
              id="menu-download-full-btn"
              onClick={() => setIsMenuDownloadOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-yellow-400 font-extrabold text-sm border border-zinc-700 shadow-lg hover:border-yellow-400/50 transition-all transform hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              <span>{language === 'ar' ? 'تحميل / طباعة المنيو الكامل' : 'Download Full Menu'}</span>
            </button>
          </div>
        </div>

        {/* Search & Quick Filters Bar */}
        <div className="mb-8 flex flex-col md:flex-row items-center justify-between gap-4 bg-[#1A1A1E] border border-zinc-800/90 p-4 rounded-2xl">
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="menu-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'ar' ? 'ابحث عن وجبة أو برجر أو صوص...' : 'Search chicken, burgers, sides...'}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-amber-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          {/* Tag filters */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              id="filter-spicy-btn"
              onClick={() => setOnlySpicy(!onlySpicy)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                onlySpicy
                  ? 'bg-[#D9480F] text-white shadow-md'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-700/60'
              }`}
            >
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>{language === 'ar' ? 'حار فقط' : 'Spicy Only'}</span>
            </button>

            <button
              id="filter-popular-btn"
              onClick={() => setOnlyPopular(!onlyPopular)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                onlyPopular
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-700/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'الأكثر طلباً' : 'Popular'}</span>
            </button>

            {(onlySpicy || onlyPopular || searchQuery) && (
              <button
                onClick={() => {
                  setOnlySpicy(false);
                  setOnlyPopular(false);
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs text-zinc-400 hover:text-red-400 font-semibold px-2 py-1"
              >
                {language === 'ar' ? 'إعادة ضبط' : 'Reset filters'}
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs (Horizontal scrolling on mobile) */}
        <div className="mb-10 overflow-x-auto pb-3 scrollbar-thin">
          <div className="flex items-center gap-3 min-w-max">
            {/* All Category */}
            <button
              id="cat-tab-all"
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-[#D9480F] to-amber-500 text-white shadow-lg shadow-red-950/50 scale-105'
                  : 'bg-[#1A1A1E] text-zinc-300 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{language === 'ar' ? 'جميع الأصناف' : 'All Menu Items'}</span>
              <span className="text-xs opacity-75 font-normal">({menuItems.length})</span>
            </button>

            {/* Specific Categories */}
            {categories.map((cat) => {
              const Icon = getCategoryIcon(cat.icon);
              const isSelected = selectedCategory === cat.id;
              const count = menuItems.filter(m => m.categoryId === cat.id).length;

              return (
                <button
                  key={cat.id}
                  id={`cat-tab-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#D9480F] to-amber-500 text-white shadow-lg shadow-red-950/50 scale-105'
                      : 'bg-[#1A1A1E] text-zinc-300 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <Icon className="w-4 h-4 text-amber-400" />
                  <span>{language === 'ar' ? cat.nameAr : cat.nameEn}</span>
                  <span className="text-xs opacity-75 font-normal">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#1A1A1E]/60 rounded-3xl border border-zinc-800 space-y-3">
            <Filter className="w-10 h-10 text-zinc-600 mx-auto" />
            <h4 className="text-lg font-bold text-zinc-300">
              {language === 'ar' ? 'لم يتم العثور على أطباق مطابقة' : 'No menu items found'}
            </h4>
            <p className="text-sm text-zinc-500">
              {language === 'ar' ? 'جرب البحث بكلمة أخرى أو تغيير الفلتر.' : 'Try changing your search terms or filter selection.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const itemName = language === 'ar' ? item.nameAr : item.nameEn;
              const itemDesc = language === 'ar' ? item.descriptionAr : item.descriptionEn;
              const whatsappUrl = getItemOrderWhatsAppUrl(item);

              return (
                <div
                  key={item.id}
                  id={`menu-card-${item.id}`}
                  className="rounded-3xl bg-[#1A1A1E] border border-zinc-800/90 overflow-hidden hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col group relative"
                >
                  {/* Image container */}
                  <div
                    className="relative aspect-[4/3] overflow-hidden cursor-pointer bg-zinc-950"
                    onClick={() => setSelectedItemForModal(item)}
                  >
                    <img
                      src={item.image}
                      alt={itemName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-black/20"></div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {item.isPopular && (
                        <span className="bg-amber-500 text-black text-[11px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          <span>{language === 'ar' ? 'الأكثر طلباً' : 'Popular'}</span>
                        </span>
                      )}
                      {item.isSpicy ? (
                        <span className="bg-red-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
                          <Flame className="w-3 h-3 fill-current" />
                          <span>{language === 'ar' ? 'حراق' : 'Spicy'}</span>
                        </span>
                      ) : item.options?.spiciness ? (
                        <span className="bg-zinc-900/90 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md">
                          {language === 'ar' ? 'عادي / حراق' : 'Normal / Spicy'}
                        </span>
                      ) : null}
                      {!item.isAvailable && (
                        <span className="bg-zinc-800 text-zinc-300 text-[11px] font-bold px-2.5 py-1 rounded-full border border-zinc-700">
                          {language === 'ar' ? 'غير متوفر حالياً' : 'Sold Out'}
                        </span>
                      )}
                    </div>

                    {/* Price in SAR */}
                    <div className="absolute bottom-3 right-3 bg-zinc-900/90 backdrop-blur-md border border-zinc-700/80 text-yellow-400 font-black text-lg px-3.5 py-1 rounded-xl shadow-lg">
                      {item.price} <span className="text-xs text-zinc-300 font-bold">SAR</span>
                    </div>

                    {item.calories && (
                      <div className="absolute bottom-3 left-3 text-[11px] text-zinc-300 bg-black/75 backdrop-blur-sm px-2 py-0.5 rounded-md border border-zinc-800">
                        {item.calories} kcal
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3
                        onClick={() => setSelectedItemForModal(item)}
                        className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors cursor-pointer"
                      >
                        {itemName}
                      </h3>
                      <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                        {itemDesc}
                      </p>

                      {/* Macronutrients breakdown from official menu */}
                      {item.macros && (
                        <div className="pt-1 flex items-center gap-2 text-[11px] text-zinc-400">
                          {item.macros.carbs && (
                            <span className="bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 text-zinc-300">
                              C: {item.macros.carbs}
                            </span>
                          )}
                          {item.macros.fat && (
                            <span className="bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 text-zinc-300">
                              F: {item.macros.fat}
                            </span>
                          )}
                          {item.macros.protein && (
                            <span className="bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 text-amber-400 font-semibold">
                              P: {item.macros.protein}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Actions: Direct WhatsApp Order + Add to Cart */}
                    <div className="pt-2 flex items-center gap-2">
                      <a
                        id={`menu-item-whatsapp-btn-${item.id}`}
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>{language === 'ar' ? 'اطلب بالواتساب' : 'Order on WhatsApp'}</span>
                      </a>

                      <button
                        id={`menu-item-add-cart-btn-${item.id}`}
                        onClick={() => addToCart(item)}
                        className="p-3 rounded-xl bg-zinc-800 hover:bg-amber-500 hover:text-black text-zinc-200 border border-zinc-700 transition-colors"
                        title={language === 'ar' ? 'إضافة إلى سلة الطلب' : 'Add to Order'}
                        aria-label="Add item to cart"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
