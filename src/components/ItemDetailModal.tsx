import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { X, MessageCircle, ShoppingBag, Flame, Sparkles, Plus, Minus, Check } from 'lucide-react';

export const ItemDetailModal: React.FC = () => {
  const {
    selectedItemForModal,
    setSelectedItemForModal,
    language,
    getItemOrderWhatsAppUrl,
    addToCart
  } = useRestaurant();

  const [selectedSpice, setSelectedSpice] = useState<string>('Regular');
  const [quantity, setQuantity] = useState<number>(1);
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);

  if (!selectedItemForModal) return null;

  const item = selectedItemForModal;
  const itemName = language === 'ar' ? item.nameAr : item.nameEn;
  const itemDesc = language === 'ar' ? item.descriptionAr : item.descriptionEn;
  const totalItemPrice = item.price * quantity;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(item, { spiciness: selectedSpice });
    }
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      setSelectedItemForModal(null);
    }, 600);
  };

  const handleWhatsAppOrder = () => {
    const url = getItemOrderWhatsAppUrl(item, selectedSpice);
    window.open(url, '_blank');
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={() => setSelectedItemForModal(null)}
    >
      <div
        className="w-full max-w-lg bg-[#18181b] border border-zinc-700 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative aspect-[16/10] bg-zinc-950">
          <img
            src={item.image}
            alt={itemName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18181b] via-transparent to-black/40"></div>

          <button
            onClick={() => setSelectedItemForModal(null)}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute top-4 left-4 flex gap-2">
            {item.isPopular && (
              <span className="bg-amber-500 text-black text-xs font-black px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>{language === 'ar' ? 'مميز' : 'Popular'}</span>
              </span>
            )}
            {item.isSpicy && (
              <span className="bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1">
                <Flame className="w-3 h-3 fill-current" />
                <span>{language === 'ar' ? 'حار' : 'Spicy'}</span>
              </span>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-black text-white">
                {itemName}
              </h3>
              <div className="bg-amber-500/10 border border-amber-500/30 text-yellow-400 font-black text-xl px-3 py-1 rounded-xl whitespace-nowrap">
                {item.price} <span className="text-xs text-zinc-300 font-bold">SAR</span>
              </div>
            </div>

            <p className="text-zinc-300 text-sm leading-relaxed">
              {itemDesc}
            </p>

            {item.calories && (
              <div className="text-xs text-zinc-400 font-medium">
                🔥 {item.calories} {language === 'ar' ? 'سعرة حرارية تقريبية' : 'Calories (approx)'}
              </div>
            )}
          </div>

          {/* Spice options if available */}
          {item.options?.spiciness && (
            <div className="space-y-2 pt-2 border-t border-zinc-800">
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                {language === 'ar' ? 'درجة الحرارة والتتبيلة' : 'Spice Level'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {item.options.spiciness.map((spice) => (
                  <button
                    key={spice}
                    type="button"
                    onClick={() => setSelectedSpice(spice)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      selectedSpice === spice
                        ? 'bg-amber-500 text-black border-amber-400 shadow-md font-extrabold'
                        : 'bg-zinc-800 text-zinc-300 border-zinc-700'
                    }`}
                  >
                    {spice}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity selector */}
          <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
            <span className="text-sm font-bold text-zinc-300">
              {language === 'ar' ? 'الكمية' : 'Quantity'}
            </span>
            <div className="flex items-center gap-3 bg-zinc-800 px-3 py-1.5 rounded-xl border border-zinc-700">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-zinc-400 hover:text-white p-1"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-black text-white px-2">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-zinc-400 hover:text-white p-1"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2.5 pt-2">
            <button
              id="modal-order-whatsapp-btn"
              onClick={handleWhatsAppOrder}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-extrabold text-sm shadow-xl shadow-emerald-950/60 transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>{language === 'ar' ? `اطلب فوراً عبر الواتساب (${totalItemPrice} ريال)` : `Order on WhatsApp (SAR ${totalItemPrice})`}</span>
            </button>

            <button
              id="modal-add-to-cart-btn"
              onClick={handleAddToCart}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl border transition-all ${
                addedAnimation
                  ? 'bg-amber-500 text-black border-amber-400 font-extrabold'
                  : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700 font-bold'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{language === 'ar' ? 'تمت الإضافة إلى القائمة!' : 'Added to Order!'}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-amber-400" />
                  <span>{language === 'ar' ? 'إضافة إلى قائمة الطلبات' : 'Add to Order List'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
