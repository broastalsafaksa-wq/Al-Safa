import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag, User, Phone, AlertCircle } from 'lucide-react';

export const CartModal: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    language,
    isRtl,
    getCartOrderWhatsAppUrl
  } = useRestaurant();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState<'pickup' | 'dinein' | 'delivery'>('pickup');
  const [specialNotes, setSpecialNotes] = useState('');
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  if (!isCartOpen) return null;

  const isNameValid = customerName.trim().length > 0;
  // Valid phone has at least 9 digits
  const phoneDigits = customerPhone.replace(/\D/g, '');
  const isPhoneValid = phoneDigits.length >= 9;

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    if (cart.length === 0) return;

    if (!isNameValid || !isPhoneValid) {
      return;
    }

    const url = getCartOrderWhatsAppUrl(
      customerName.trim(),
      customerPhone.trim(),
      orderType,
      specialNotes.trim()
    );
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-[#18181b] border-l border-zinc-800 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">
                {language === 'ar' ? 'طلب الواتساب السريع' : 'WhatsApp Order List'}
              </h3>
              <p className="text-xs text-zinc-400">
                {cart.length} {language === 'ar' ? 'أصناف محددة' : 'items selected'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Item List & Form */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center mx-auto text-zinc-500">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="text-base font-bold text-zinc-300">
                {language === 'ar' ? 'قائمة الطلب فارغة' : 'Your order is empty'}
              </h4>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                {language === 'ar'
                  ? 'تصفح قائمة الطعام وأضف وجباتك المفضلة لبناء طلبك وإرساله فوراً عبر الواتساب.'
                  : 'Browse the menu and add your favorite items to send your customized order directly.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item, idx) => {
                const itemName = language === 'ar' ? item.menuItem.nameAr : item.menuItem.nameEn;
                const itemSubtotal = item.menuItem.price * item.quantity;

                return (
                  <div
                    key={idx}
                    className="p-3.5 bg-zinc-900/90 border border-zinc-800 rounded-2xl flex items-center justify-between gap-3 shadow-md"
                  >
                    <img
                      src={item.menuItem.image}
                      alt={itemName}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-xl object-cover border border-zinc-700/60 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-white truncate">
                        {itemName}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold mt-0.5">
                        <span>{itemSubtotal} SAR</span>
                        {item.selectedSpice && (
                          <span className="text-[10px] bg-red-950 text-red-300 px-1.5 py-0.5 rounded">
                            {item.selectedSpice}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 bg-zinc-800/80 px-2 py-1 rounded-xl border border-zinc-700/60">
                      <button
                        onClick={() => updateCartQuantity(idx, -1)}
                        className="text-zinc-400 hover:text-white p-1"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-black text-white px-1">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(idx, 1)}
                        className="text-zinc-400 hover:text-white p-1"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(idx)}
                      className="text-zinc-500 hover:text-red-400 p-1 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}

              <div className="flex justify-end pt-1">
                <button
                  onClick={clearCart}
                  className="text-xs text-zinc-500 hover:text-red-400 font-semibold underline"
                >
                  {language === 'ar' ? 'تفريغ القائمة' : 'Clear all'}
                </button>
              </div>
            </div>
          )}

          {/* Order Details Form when Cart has items */}
          {cart.length > 0 && (
            <div className="mt-6 pt-6 border-t border-zinc-800 space-y-4">
              {/* Order Type */}
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-2">
                  {language === 'ar' ? 'نوع الطلب' : 'Order Type'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'pickup', labelEn: 'Takeaway', labelAr: 'استلام سفري' },
                    { id: 'dinein', labelEn: 'Dine-in', labelAr: 'تناول محلي' },
                    { id: 'delivery', labelEn: 'Delivery', labelAr: 'توصيل' },
                  ].map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setOrderType(t.id as any)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        orderType === t.id
                          ? 'bg-amber-500 text-black border-amber-400 shadow-md font-black'
                          : 'bg-zinc-800/80 text-zinc-300 border-zinc-700 hover:bg-zinc-800'
                      }`}
                    >
                      {language === 'ar' ? t.labelAr : t.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Customer Name (Mandatory) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-amber-400" />
                    <span>{language === 'ar' ? 'اسم العميل' : 'Customer Name'}</span>
                    <span className="text-red-400 font-bold text-xs">*</span>
                  </label>
                  <span className="text-[10px] text-amber-400/90 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                    {language === 'ar' ? 'إجباري' : 'Required'}
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={language === 'ar' ? 'مثال: محمد عبدالله' : 'e.g. Mohammed Abdullah'}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-zinc-800/90 border text-white text-xs focus:outline-none transition-colors ${
                      attemptedSubmit && !isNameValid
                        ? 'border-red-500 bg-red-950/20 focus:border-red-400 text-red-100 placeholder-red-400/60'
                        : 'border-zinc-700 focus:border-amber-400'
                    }`}
                  />
                </div>
                {attemptedSubmit && !isNameValid && (
                  <p className="mt-1 text-[11px] text-red-400 flex items-center gap-1 font-semibold animate-in fade-in">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{language === 'ar' ? 'يرجى إدخال اسمك لإتمام الطلب' : 'Please enter your name to proceed'}</span>
                  </p>
                )}
              </div>

              {/* Customer Mobile Number (Mandatory, placed after Name) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>{language === 'ar' ? 'رقم الجوال' : 'Mobile Number'}</span>
                    <span className="text-red-400 font-bold text-xs">*</span>
                  </label>
                  <span className="text-[10px] text-amber-400/90 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                    {language === 'ar' ? 'إجباري' : 'Required'}
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={language === 'ar' ? '05XXXXXXXX' : '05XXXXXXXX'}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-zinc-800/90 border text-white text-xs focus:outline-none transition-colors dir-ltr ${
                      attemptedSubmit && !isPhoneValid
                        ? 'border-red-500 bg-red-950/20 focus:border-red-400 text-red-100 placeholder-red-400/60'
                        : 'border-zinc-700 focus:border-amber-400'
                    }`}
                  />
                </div>
                {attemptedSubmit && !isPhoneValid && (
                  <p className="mt-1 text-[11px] text-red-400 flex items-center gap-1 font-semibold animate-in fade-in">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'يرجى إدخال رقم جوال صحيح (مثال: 05XXXXXXXX)'
                        : 'Please enter a valid mobile number (e.g. 05XXXXXXXX)'}
                    </span>
                  </p>
                )}
              </div>

              {/* Special Instructions */}
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1.5">
                  {language === 'ar' ? 'ملاحظات خاصة (مثال: ثوم إضافي، حار)' : 'Special Requests (e.g. extra toum)'}
                </label>
                <textarea
                  rows={2}
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder={language === 'ar' ? 'أي طلبات إضافية...' : 'Any special requests...'}
                  className="w-full px-3.5 py-2 rounded-xl bg-zinc-800/90 border border-zinc-700 text-white text-xs focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer & Submit to WhatsApp */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-zinc-800 bg-zinc-900/95 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-zinc-400">
                {language === 'ar' ? 'المجموع الكلي' : 'Estimated Total'}
              </span>
              <span className="text-2xl font-black text-yellow-400">
                {cartTotal} <span className="text-xs text-zinc-300 font-bold">SAR</span>
              </span>
            </div>

            {attemptedSubmit && (!isNameValid || !isPhoneValid) && (
              <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-800/60 flex items-center gap-2 text-xs text-red-300">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>
                  {language === 'ar'
                    ? 'يرجى تعبئة الاسم ورقم الجوال للمتابعة إلى الواتساب.'
                    : 'Please fill in both Name and Mobile Number to send your order.'}
                </span>
              </div>
            )}

            <button
              id="cart-submit-whatsapp-order-btn"
              onClick={handleSendOrder}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-500 hover:from-emerald-500 hover:to-green-400 text-white font-black text-base shadow-xl shadow-emerald-950/70 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>{language === 'ar' ? 'إرسال الطلب عبر الواتساب' : 'Send Order to WhatsApp'}</span>
            </button>

            <p className="text-[11px] text-zinc-500 text-center">
              {language === 'ar'
                ? 'سيتم فتح تطبيق الواتساب مع رسالة منسقة باسمك ورقم جوالك وتفاصيل طلبك.'
                : 'Will launch WhatsApp with your name, phone number, and items formatted.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

