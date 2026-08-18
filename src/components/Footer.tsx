import React from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { BrandLogo } from './BrandLogo';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  MessageCircle,
  Instagram,
  Facebook,
  Sparkles,
  ArrowUp
} from 'lucide-react';

interface FooterProps {
  onNavClick: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  const { restaurantInfo, language, getGeneralOrderWhatsAppUrl } = useRestaurant();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', labelEn: 'Home', labelAr: 'الرئيسية' },
    { id: 'about', labelEn: 'About', labelAr: 'عن المطعم' },
    { id: 'menu', labelEn: 'Menu', labelAr: 'قائمة الطعام' },
    { id: 'location', labelEn: 'Location', labelAr: 'موقعنا' },
    { id: 'contact', labelEn: 'Contact', labelAr: 'اتصل بنا' },
  ];

  return (
    <footer className="bg-[#0A0A0C] border-t border-zinc-800/80 text-zinc-400 text-sm relative no-print pb-20 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-zinc-800/80">
          
          {/* Column 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="lg" showText={true} />

            <p className="text-zinc-300 font-bold text-sm">
              {language === 'ar' ? restaurantInfo.taglineAr : restaurantInfo.tagline}
            </p>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              {language === 'ar'
                ? 'مطعم بروستد الصفا في الخبر يقدم أشهى وجبات البروستد المقرمش والبرجر الطازج بتتبيلة حصرية وجودة عالية منذ 5 سنوات.'
                : 'Broast Al Safa serves freshly fried, crispy and juicy broasted chicken, loaded burgers, and delicious sides in Al Khobar, Saudi Arabia.'}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={restaurantInfo.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors border border-zinc-700/60"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href={restaurantInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors border border-zinc-700/60"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={getGeneralOrderWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-700 text-emerald-400 hover:bg-emerald-900 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-2.5 text-xs">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavClick(link.id)}
                    className="text-zinc-400 hover:text-yellow-400 transition-colors font-medium"
                  >
                    {language === 'ar' ? link.labelAr : link.labelEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider">
              {language === 'ar' ? 'معلومات الاتصال' : 'Contact Us'}
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${restaurantInfo.phone}`} className="text-zinc-300 hover:text-white font-mono font-bold">
                  {restaurantInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={getGeneralOrderWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-white font-mono font-bold">
                  {restaurantInfo.whatsappNumber}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-400 shrink-0" />
                <a href={`mailto:${restaurantInfo.email}`} className="text-zinc-300 hover:text-white truncate">
                  {restaurantInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-zinc-300 font-bold block">
                    {language === 'ar' ? 'الأحد – السبت' : 'Sunday – Saturday'}
                  </span>
                  <span className="text-amber-400 font-semibold">1:00 PM – 2:00 AM</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Address & Directions (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider">
              {language === 'ar' ? 'العنوان والموقع' : 'Location & Directions'}
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-zinc-300 leading-relaxed">
                  {language === 'ar' ? restaurantInfo.addressAr : restaurantInfo.address}
                </span>
              </div>

              <a
                id="footer-get-directions-btn"
                href={restaurantInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-yellow-400 font-bold text-xs border border-zinc-700 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'الاتجاهات عبر Google Maps' : 'Get Directions'}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 Broast Al Safa. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-zinc-400 font-medium">
              {language === 'ar' ? 'مطعم بروستد الصفا — الخبر، السعودية' : 'Broast Al Safa — Al Khobar, Saudi Arabia'}
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
