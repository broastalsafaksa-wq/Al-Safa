import React from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { MessageCircle, Phone, UtensilsCrossed, Navigation, ShoppingBag } from 'lucide-react';

interface FloatingActionsProps {
  onMenuClick: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onMenuClick }) => {
  const {
    restaurantInfo,
    language,
    getGeneralOrderWhatsAppUrl,
    cartCount,
    setIsCartOpen
  } = useRestaurant();

  const whatsappUrl = getGeneralOrderWhatsAppUrl();

  return (
    <>
      {/* Desktop & Mobile Floating WhatsApp Button (Bottom Right) */}
      <div className="fixed bottom-20 sm:bottom-8 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
        {/* Floating Cart Pill if Cart has items */}
        {cartCount > 0 && (
          <button
            id="floating-cart-pill-btn"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-zinc-900/95 border-2 border-amber-400 text-yellow-400 font-extrabold text-xs sm:text-sm shadow-2xl hover:scale-105 transition-transform"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{cartCount} {language === 'ar' ? 'أصناف في الطلب' : 'items in order'}</span>
          </button>
        )}

        {/* WhatsApp Main Bubble */}
        <a
          id="floating-whatsapp-btn"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-4 py-3.5 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-500 hover:from-emerald-500 hover:to-green-400 text-white font-black text-sm sm:text-base shadow-2xl shadow-emerald-950/80 hover:scale-105 active:scale-95 transition-all border-2 border-emerald-300/40 group"
          title={language === 'ar' ? 'اطلب عبر الواتساب (0510410245)' : 'Order on WhatsApp (0510410245)'}
        >
          <MessageCircle className="w-6 h-6 fill-current group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline font-bold">
            {language === 'ar' ? 'اطلب عبر الواتساب' : 'Order on WhatsApp'}
          </span>
        </a>
      </div>

      {/* Fixed Bottom Action Bar for Mobile Devices */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#141416]/95 backdrop-blur-lg border-t border-zinc-800 px-3 py-2">
        <div className="grid grid-cols-4 gap-1 text-center">
          
          {/* 1. Call */}
          <a
            id="mobile-bar-call-btn"
            href={`tel:${restaurantInfo.phone}`}
            className="flex flex-col items-center justify-center py-1 rounded-xl text-zinc-300 active:bg-zinc-800"
          >
            <Phone className="w-4 h-4 text-amber-400 mb-0.5" />
            <span className="text-[10px] font-bold">{language === 'ar' ? 'اتصال' : 'Call'}</span>
          </a>

          {/* 2. WhatsApp */}
          <a
            id="mobile-bar-whatsapp-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1 rounded-xl bg-emerald-950/90 border border-emerald-700/60 text-emerald-300 active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-emerald-400 mb-0.5" />
            <span className="text-[10px] font-bold">{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
          </a>

          {/* 3. Menu */}
          <button
            id="mobile-bar-menu-btn"
            onClick={onMenuClick}
            className="flex flex-col items-center justify-center py-1 rounded-xl text-zinc-300 active:bg-zinc-800"
          >
            <UtensilsCrossed className="w-4 h-4 text-yellow-400 mb-0.5" />
            <span className="text-[10px] font-bold">{language === 'ar' ? 'المنيو' : 'Menu'}</span>
          </button>

          {/* 4. Directions */}
          <a
            id="mobile-bar-directions-btn"
            href={restaurantInfo.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1 rounded-xl text-zinc-300 active:bg-zinc-800"
          >
            <Navigation className="w-4 h-4 text-red-400 mb-0.5" />
            <span className="text-[10px] font-bold">{language === 'ar' ? 'الاتجاهات' : 'Directions'}</span>
          </a>

        </div>
      </div>
    </>
  );
};
