import React from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { Sparkles, Flame, MessageCircle, MapPin } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const { language } = useRestaurant();

  const features = [
    {
      id: 'freshly-prepared',
      icon: Sparkles,
      iconColor: 'text-amber-400',
      bgGlow: 'from-amber-500/20 to-transparent',
      titleEn: 'Freshly Prepared',
      titleAr: 'تحضير طازج يومياً',
      descEn: 'Freshly prepared food with delicious flavor and crispy texture.',
      descAr: 'تحضير طازج ومقلي فوراً عند الطلب لنضمن لك قرمشة ذهبية وطعماً غنياً لا ينسى.'
    },
    {
      id: 'bold-local-taste',
      icon: Flame,
      iconColor: 'text-red-400',
      bgGlow: 'from-red-500/20 to-transparent',
      titleEn: 'Bold Local Taste',
      titleAr: 'نكهة محلية قوية',
      descEn: 'Great taste inspired by local preferences and our own signature spices.',
      descAr: 'مذاق أصيل مستوحى من الذوق المحلي وتتبيلتنا السرية المميزة التي يعشقها الجميع.'
    },
    {
      id: 'easy-ordering',
      icon: MessageCircle,
      iconColor: 'text-emerald-400',
      bgGlow: 'from-emerald-500/20 to-transparent',
      titleEn: 'Easy Ordering',
      titleAr: 'طلب سهل عبر الواتساب',
      descEn: 'Order quickly and conveniently through WhatsApp.',
      descAr: 'اطلب وجبتك بضغطة زر واحدة عبر الواتساب واستلمها ساخنة وطازجة بدون انتظار.'
    },
    {
      id: 'serving-al-khobar',
      icon: MapPin,
      iconColor: 'text-yellow-400',
      bgGlow: 'from-yellow-500/20 to-transparent',
      titleEn: 'Serving Al Khobar',
      titleAr: 'نخدم أهل الخبر',
      descEn: 'Proudly serving customers in Al Khobar.',
      descAr: 'نفخر بخدمة أهالي وزوار مدينة الخبر في الخبر الجنوبية بحب وإتقان منذ سنوات.'
    }
  ];

  return (
    <section id="features" className="py-14 bg-[#141417] border-y border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.id}
                id={`feature-card-${f.id}`}
                className="relative rounded-2xl bg-[#1A1A1E] border border-zinc-800/80 p-6 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 group shadow-xl"
              >
                {/* Accent top gradient indicator */}
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${f.bgGlow} rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>

                <div className="w-12 h-12 rounded-xl bg-zinc-800/90 border border-zinc-700/60 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className={`w-6 h-6 ${f.iconColor}`} />
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                  {language === 'ar' ? f.titleAr : f.titleEn}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed font-normal">
                  {language === 'ar' ? f.descAr : f.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
