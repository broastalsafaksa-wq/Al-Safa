import React from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { MapPin, Phone, Clock, MessageCircle, Navigation, ExternalLink, ShieldCheck } from 'lucide-react';

export const LocationHoursSection: React.FC = () => {
  const {
    restaurantInfo,
    language,
    getGeneralOrderWhatsAppUrl,
    isOpenNow
  } = useRestaurant();

  const daysOfWeek = [
    { dayEn: 'Sunday', dayAr: 'الأحد', hours: '1:00 PM – 2:00 AM' },
    { dayEn: 'Monday', dayAr: 'الإثنين', hours: '1:00 PM – 2:00 AM' },
    { dayEn: 'Tuesday', dayAr: 'الثلاثاء', hours: '1:00 PM – 2:00 AM' },
    { dayEn: 'Wednesday', dayAr: 'الأربعاء', hours: '1:00 PM – 2:00 AM' },
    { dayEn: 'Thursday', dayAr: 'الخميس', hours: '1:00 PM – 2:00 AM' },
    { dayEn: 'Friday', dayAr: 'الجمعة', hours: '1:00 PM – 2:00 AM' },
    { dayEn: 'Saturday', dayAr: 'السبت', hours: '1:00 PM – 2:00 AM' },
  ];

  return (
    <section id="location" className="py-24 bg-[#0F0F0F] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'موقعنا وساعات العمل' : 'Location & Opening Hours'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            {language === 'ar' ? 'تفضل بزيارتنا في الخبر' : 'Visit Us in Al Khobar'}
          </h2>

          <p className="text-zinc-400 text-base">
            {language === 'ar'
              ? 'نرحب بكم يومياً في مطعم بروستد الصفا لتناول أشهى الوجبات الساخنة أو الاستلام الفوري.'
              : 'Visit our welcoming dining branch or pick up your hot, freshly fried orders in Al Khobar.'}
          </p>
        </div>

        {/* Location & Hours Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Cards: Details, Hours & Action Buttons */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="bg-[#1A1A1E] border border-zinc-800/90 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white mb-1">
                    {language === 'ar' ? 'العنوان' : 'Restaurant Address'}
                  </h3>
                  <p className="text-sm text-zinc-300 font-medium leading-relaxed">
                    {language === 'ar' ? restaurantInfo.addressAr : restaurantInfo.address}
                  </p>
                  <p className="text-xs text-amber-400 font-semibold mt-1">
                    {language === 'ar' ? 'الشارع الحادي والعشرون (21st St) — الخبر الجنوبية' : '21st Street — Al Khobar Al Janubiyah'}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 grid grid-cols-2 gap-3">
                <a
                  id="location-get-directions-btn"
                  href={restaurantInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-950/40 transition-all transform hover:-translate-y-0.5"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{language === 'ar' ? 'الاتجاهات (Maps)' : 'Get Directions'}</span>
                </a>

                <a
                  id="location-call-btn"
                  href={`tel:${restaurantInfo.phone}`}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs sm:text-sm border border-zinc-700 transition-all"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>{language === 'ar' ? 'اتصل الآن' : 'Call Now'}</span>
                </a>
              </div>

              <a
                id="location-whatsapp-btn"
                href={getGeneralOrderWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-950/40 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{language === 'ar' ? 'طلب فوري عبر الواتساب' : 'Order on WhatsApp'}</span>
              </a>
            </div>

            {/* Opening Hours Card with Live Status */}
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-950/80 border border-red-800/60 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-white">
                      {language === 'ar' ? 'ساعات العمل' : 'Opening Hours'}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {language === 'ar' ? 'طوال أيام الأسبوع' : 'Open 7 Days a Week'}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${
                  isOpenNow
                    ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                    : 'bg-amber-950 border-amber-700 text-amber-300'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></span>
                  <span>{isOpenNow ? (language === 'ar' ? 'مفتوح الآن' : 'Open Now') : (language === 'ar' ? 'مغلق حالياً' : 'Closed Now')}</span>
                </span>
              </div>

              {/* Hours Schedule */}
              <div className="space-y-2 pt-2 text-sm border-t border-zinc-800">
                <div className="flex items-center justify-between py-1.5 text-zinc-200 font-bold bg-zinc-800/40 px-3 rounded-lg">
                  <span>{language === 'ar' ? 'الأحد – السبت (يومياً)' : 'Sunday – Saturday'}</span>
                  <span className="text-amber-400">1:00 PM – 2:00 AM</span>
                </div>
                <p className="text-[11px] text-zinc-400 text-center pt-1">
                  {language === 'ar'
                    ? 'نستقبل طلبات الاستلام والطلب المحلي والتوصيل حتى الساعة 2:00 صباحاً.'
                    : 'Serving dine-in, takeaway and WhatsApp pickup orders daily until 2:00 AM.'}
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive View & Directions Embed */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden bg-zinc-900 border-2 border-zinc-800 shadow-2xl relative h-[420px] sm:h-[500px]">
              
              {/* Google Maps Iframe Embed with fallback */}
              <iframe
                title="Broast Al Safa Location in Al Khobar"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3576.7118314167156!2d50.2112443!3d26.2828453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49e83bd82c8dc5%3A0xb36f2f0a59bbbb36!2sBroast%20Al%20Safa!5e0!3m2!1sen!2ssa!4v1710000000000!5m2!1sen!2ssa"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[20%] contrast-105"
              ></iframe>

              {/* Floating Overlay Badge on Map */}
              <div className="absolute top-4 left-4 right-4 sm:right-auto bg-[#18181b]/95 backdrop-blur-md border border-zinc-700/90 rounded-2xl p-4 shadow-xl flex items-center justify-between sm:justify-start gap-4">
                <div>
                  <div className="text-amber-400 font-extrabold text-sm">
                    {restaurantInfo.name}
                  </div>
                  <div className="text-zinc-300 text-xs font-medium">
                    {language === 'ar' ? 'حي الخبر الجنوبية، شارع 21' : 'Al Khobar Al Janubiyah, 21st St'}
                  </div>
                </div>
                <a
                  href={restaurantInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-amber-500 hover:bg-amber-400 text-black rounded-xl font-bold text-xs flex items-center gap-1 shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="hidden sm:inline">{language === 'ar' ? 'فتح الخريطة' : 'Open in Maps'}</span>
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
