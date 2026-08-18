import React from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { ShieldCheck, Heart, Award, Sparkles, Clock, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { about, milestones, language } = useRestaurant();

  const defaultValues = [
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
  ];

  const displayValues = about.values && about.values.length > 0 ? about.values : defaultValues;

  return (
    <section id="about" className="py-24 bg-[#0F0F0F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Left Column: Image with Shop Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-zinc-700/80 shadow-2xl shadow-black/80 group">
              <img
                src={about.shopPhoto}
                alt="Broast Al Safa Restaurant in Al Khobar"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Floating Experience Badge */}
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto bg-[#18181b]/95 backdrop-blur-md border border-zinc-700/90 rounded-2xl p-4 shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-[#D9480F] flex items-center justify-center text-black font-black text-2xl shadow-md">
                  {about.experienceYears || 5}+
                </div>
                <div>
                  <div className="text-white font-extrabold text-sm sm:text-base">
                    {language === 'ar' ? 'سنوات من الخبرة والتميز' : 'Years of Local Excellence'}
                  </div>
                  <div className="text-zinc-400 text-xs">
                    {language === 'ar' ? 'في الخبر الجنوبية، المملكة العربية السعودية' : 'Al Khobar Al Janubiyah, KSA'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'قصة مطعمنا' : 'About Broast Al Safa'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              {language === 'ar' ? about.titleAr : about.titleEn}
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal">
              {language === 'ar' ? about.descriptionAr : about.descriptionEn}
            </p>

            <div className="pt-2 space-y-4">
              {displayValues.map((v, i) => (
                <div key={v.id || i} className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-950 border border-emerald-700/60 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base">
                      {language === 'ar' ? v.titleAr : v.titleEn}
                    </h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {language === 'ar' ? v.descAr : v.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Timeline / Our Story Section */}
        <div className="bg-[#141417] border border-zinc-800/90 rounded-3xl p-8 sm:p-12 relative">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {language === 'ar' ? 'مسيرتنا وقصتنا' : 'Our Story & Journey'}
            </h3>
            <p className="text-zinc-400 text-sm">
              {language === 'ar' ? about.storyHeadingAr : about.storyHeadingEn}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                id={`milestone-card-${idx}`}
                className="bg-[#1A1A1E] border border-zinc-800/80 rounded-2xl p-6 relative group hover:border-amber-500/40 transition-colors"
              >
                <div className="text-2xl font-black text-yellow-400 mb-2">
                  {m.year}
                </div>
                <h4 className="text-base font-bold text-white mb-2">
                  {language === 'ar' ? m.titleAr : m.titleEn}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {language === 'ar' ? m.descriptionAr : m.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
