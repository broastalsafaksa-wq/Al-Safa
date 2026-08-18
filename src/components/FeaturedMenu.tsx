import React from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { MenuItem } from '../types';
import { MessageCircle, ShoppingBag, Flame, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

interface FeaturedMenuProps {
  onViewAllMenu: () => void;
}

export const FeaturedMenu: React.FC<FeaturedMenuProps> = ({ onViewAllMenu }) => {
  const {
    menuItems,
    language,
    isRtl,
    getItemOrderWhatsAppUrl,
    addToCart,
    setSelectedItemForModal
  } = useRestaurant();

  // Get popular / signature favorites
  const favorites = menuItems.filter(item => item.isPopular).slice(0, 6);

  return (
    <section id="favorites" className="py-20 bg-[#0F0F0F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'المفضلة لدى العملاء' : 'Most Popular Picks'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {language === 'ar' ? 'أطباقنا المفضلة' : 'Our Favorites'}
            </h2>
            <p className="text-zinc-400 text-base max-w-xl">
              {language === 'ar'
                ? 'تشكيلة مختارة من ألذ وجبات البروستد والبرجر والمقبلات الأكثر طلباً في الخبر.'
                : 'Handcrafted broasted meals, loaded burgers, and golden sides that our Al Khobar customers crave.'}
            </p>
          </div>

          <button
            id="featured-view-full-menu-btn"
            onClick={onViewAllMenu}
            className="self-center md:self-end inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800/90 hover:bg-zinc-700 text-yellow-400 font-bold text-sm border border-zinc-700/80 transition-all group"
          >
            <span>{language === 'ar' ? 'مشاهدة المنيو بالكامل' : 'View Full Menu'}</span>
            {isRtl ? (
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            ) : (
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            )}
          </button>
        </div>

        {/* Favorites Food Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map((item) => {
            const itemName = language === 'ar' ? item.nameAr : item.nameEn;
            const itemDesc = language === 'ar' ? item.descriptionAr : item.descriptionEn;
            const whatsappUrl = getItemOrderWhatsAppUrl(item);

            return (
              <div
                key={item.id}
                id={`favorite-card-${item.id}`}
                className="rounded-3xl bg-[#1A1A1E] border border-zinc-800/90 overflow-hidden hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col group"
              >
                {/* Food Image Container */}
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
                  
                  {/* Subtle Dark Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-black/20"></div>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {item.isPopular && (
                      <span className="bg-amber-500 text-black text-[11px] font-black px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 uppercase tracking-wide">
                        <Sparkles className="w-3 h-3" />
                        <span>{language === 'ar' ? 'مميز' : 'Popular'}</span>
                      </span>
                    )}
                    {item.isSpicy && (
                      <span className="bg-red-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
                        <Flame className="w-3 h-3 fill-current" />
                        <span>{language === 'ar' ? 'حار' : 'Spicy'}</span>
                      </span>
                    )}
                  </div>

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-3 right-3 bg-zinc-900/90 backdrop-blur-md border border-zinc-700/80 text-yellow-400 font-extrabold text-base px-3 py-1 rounded-xl shadow-lg">
                    {item.price} <span className="text-xs text-zinc-300 font-bold">SAR</span>
                  </div>
                </div>

                {/* Card Body */}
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
                  </div>

                  {/* Actions: Primary WhatsApp Button + Quick Add to Cart */}
                  <div className="pt-2 flex items-center gap-2">
                    <a
                      id={`favorite-whatsapp-btn-${item.id}`}
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md hover:shadow-emerald-950/50 transition-colors"
                      title={language === 'ar' ? 'اطلب هذا الصنف عبر الواتساب' : 'Order this item on WhatsApp'}
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>{language === 'ar' ? 'اطلب بالواتساب' : 'Order on WhatsApp'}</span>
                    </a>

                    <button
                      id={`favorite-add-cart-btn-${item.id}`}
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

      </div>
    </section>
  );
};
