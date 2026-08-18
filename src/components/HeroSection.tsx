import React from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { MessageCircle, UtensilsCrossed, Sparkles, MapPin, Clock, ShieldCheck, Flame } from 'lucide-react';

interface HeroSectionProps {
  onViewMenuClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onViewMenuClick }) => {
  const {
    restaurantInfo,
    homepage,
    language,
    getGeneralOrderWhatsAppUrl,
    isOpenNow
  } = useRestaurant();

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#0F0F0F]"
    >
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[520px] bg-[#D9480F]/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[420px] h-[420px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Local Trust Badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-800/60 text-red-300 text-xs font-bold shadow-inner">
                <Flame className="w-3.5 h-3.5 text-red-400 fill-red-400" />
                <span>{language === 'ar' ? 'أصلي وطازج 100%' : '100% Fresh & Authentic'}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-800/90 border border-zinc-700/60 text-zinc-300 text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{language === 'ar' ? 'الخبر الجنوبية — شارع 21' : 'Al Khobar — 21st St'}</span>
              </span>

              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
                isOpenNow
                  ? 'bg-emerald-950/80 border-emerald-800/60 text-emerald-300'
                  : 'bg-amber-950/80 border-amber-800/60 text-amber-300'
              }`}>
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {isOpenNow
                    ? (language === 'ar' ? 'مفتوح الآن (1:00 م - 2:00 ص)' : 'Open Now (1:00 PM – 2:00 AM)')
                    : (language === 'ar' ? 'يفتح يومياً 1:00 ظهراً' : 'Opens Daily at 1:00 PM')}
                </span>
              </span>
            </div>

            {/* Brand Title & Hero Headline */}
            <div className="space-y-3">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <h2 className="text-amber-400 font-extrabold text-xl sm:text-2xl tracking-wide uppercase">
                  {restaurantInfo.name}
                </h2>
                <span className="text-zinc-600 font-bold">•</span>
                <span className="text-red-400 font-extrabold text-xl sm:text-2xl font-['Tajawal']">
                  {restaurantInfo.nameAr}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
                {language === 'ar' ? (
                  <>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500">
                      {homepage.heroHeadingAr}
                    </span>
                  </>
                ) : (
                  <>
                    Freshly Fried,{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-400 to-red-500">
                      Bold & Loaded.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-zinc-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                {language === 'ar' ? homepage.heroSubheadingAr : homepage.heroSubheadingEn}
              </p>
            </div>

            {/* Key Value Micro Bullet Points */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-2 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="bg-zinc-900/80 border border-zinc-800/80 rounded-2xl p-3 text-center">
                <div className="text-lg sm:text-xl font-extrabold text-yellow-400">5+</div>
                <div className="text-[11px] text-zinc-400 font-medium">
                  {language === 'ar' ? 'سنوات بالخبر' : 'Years in Khobar'}
                </div>
              </div>
              <div className="bg-zinc-900/80 border border-zinc-800/80 rounded-2xl p-3 text-center">
                <div className="text-lg sm:text-xl font-extrabold text-amber-400">100%</div>
                <div className="text-[11px] text-zinc-400 font-medium">
                  {language === 'ar' ? 'تحضير طازج' : 'Fresh Fried'}
                </div>
              </div>
              <div className="bg-zinc-900/80 border border-zinc-800/80 rounded-2xl p-3 text-center">
                <div className="text-lg sm:text-xl font-extrabold text-emerald-400">⚡ Fast</div>
                <div className="text-[11px] text-zinc-400 font-medium">
                  {language === 'ar' ? 'طلب واتساب' : 'WhatsApp Order'}
                </div>
              </div>
            </div>

            {/* Primary & Secondary Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                id="hero-order-whatsapp-btn"
                href={getGeneralOrderWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-500 hover:from-emerald-500 hover:to-green-400 text-white font-extrabold text-lg shadow-xl shadow-emerald-950/60 hover:shadow-emerald-900/80 transform hover:-translate-y-1 active:translate-y-0 transition-all border border-emerald-400/30 group"
              >
                <MessageCircle className="w-6 h-6 fill-current group-hover:scale-110 transition-transform" />
                <span>{language === 'ar' ? 'اطلب عبر الواتساب' : 'Order on WhatsApp'}</span>
              </a>

              <button
                id="hero-view-menu-btn"
                onClick={onViewMenuClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-zinc-800/90 hover:bg-zinc-700/90 text-zinc-100 hover:text-white font-bold text-base border border-zinc-700/80 hover:border-zinc-600 transition-all shadow-md"
              >
                <UtensilsCrossed className="w-5 h-5 text-amber-400" />
                <span>{language === 'ar' ? 'تصفح قائمة الطعام' : 'View Menu'}</span>
              </button>
            </div>

            {/* Phone direct highlight */}
            <div className="pt-2 text-xs sm:text-sm text-zinc-400 flex items-center justify-center lg:justify-start gap-2">
              <span>{language === 'ar' ? 'أو اتصل مباشرة:' : 'Or call directly:'}</span>
              <a
                href={`tel:${restaurantInfo.phone}`}
                className="font-bold text-yellow-400 hover:text-yellow-300 hover:underline"
              >
                {restaurantInfo.phone}
              </a>
            </div>

          </div>

          {/* Right Column: Hero High-Res Food Imagery */}
          <div className="lg:col-span-5 relative">
            
            {/* Glowing Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/30 to-amber-500/30 rounded-3xl blur-2xl transform scale-95"></div>

            {/* Main Featured Food Card */}
            <div className="relative rounded-3xl overflow-hidden bg-[#18181b] border-2 border-zinc-700/70 shadow-2xl shadow-black/80 group">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden">
                <img
                  src={homepage.heroImage}
                  alt="Broast Al Safa Crispy Chicken Feast"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Visual Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                {/* Floating Special Badge */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-black px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
                  <span>{language === 'ar' ? 'الأكثر طلباً' : 'Signature Broast'}</span>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      {language === 'ar' ? 'وجبة البروستد المقرمشة' : 'Freshly Fried Golden Broast'}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      {language === 'ar' ? 'وجبة 4 قطع + ثومية وبطاطس' : '4-Piece Meal + Garlic Toum'}
                    </h3>
                  </div>
                  <div className="bg-amber-400 text-black font-black text-lg px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap">
                    19 SAR
                  </div>
                </div>
              </div>

              {/* Bottom Quick Feature bar inside card */}
              <div className="p-4 bg-zinc-900/90 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-300">
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{language === 'ar' ? 'تتبيلة سرية طازجة' : 'Secret House Spices'}</span>
                </div>
                <span className="text-zinc-500">•</span>
                <span className="text-zinc-400">{language === 'ar' ? 'قلي عند الطلب' : 'Cooked to Order'}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
