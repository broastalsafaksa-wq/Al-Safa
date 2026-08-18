import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { BrandLogo } from './BrandLogo';
import {
  Menu as MenuIcon,
  X,
  Phone,
  MessageCircle,
  ShoppingBag,
  Clock,
  MapPin,
  Settings,
  Languages,
  Utensils
} from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
  const {
    restaurantInfo,
    language,
    setLanguage,
    isRtl,
    cartCount,
    setIsCartOpen,
    setIsAdminOpen,
    getGeneralOrderWhatsAppUrl,
    isOpenNow,
    homepage
  } = useRestaurant();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', labelEn: 'Home', labelAr: 'الرئيسية' },
    { id: 'menu', labelEn: 'Menu', labelAr: 'قائمة الطعام' },
    { id: 'about', labelEn: 'About', labelAr: 'عن المطعم' },
    { id: 'location', labelEn: 'Location', labelAr: 'موقعنا' },
    { id: 'contact', labelEn: 'Contact', labelAr: 'اتصل بنا' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0F0F0F]/95 backdrop-blur-md border-b border-zinc-800/80 shadow-2xl py-3'
          : 'bg-gradient-to-b from-[#0F0F0F]/90 via-[#0F0F0F]/50 to-transparent py-4'
      }`}
    >
      {/* Top micro announcement bar */}
      {homepage.showAnnouncement && (
        <div className="hidden lg:block bg-gradient-to-r from-[#B91C1C] via-[#D9480F] to-[#B91C1C] text-white text-xs font-semibold py-1.5 px-4 text-center tracking-wide border-b border-red-800/40">
          <span>{language === 'ar' ? homepage.announcementTextAr : homepage.announcementTextEn}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Restaurant Name */}
          <button
            id="nav-brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 sm:gap-3.5 text-left group focus:outline-none py-1"
          >
            <BrandLogo size="md" showText={false} badgeStyle="white-circle" />

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-black text-lg sm:text-2xl text-white tracking-tight group-hover:text-amber-400 transition-colors">
                  {restaurantInfo.name}
                </span>
                <span className="text-xs sm:text-sm font-black text-[#DC2626] font-['Tajawal'] hidden sm:inline-block">
                  {restaurantInfo.nameAr}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] sm:text-xs text-zinc-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  Al Khobar
                </span>
                <span className="text-zinc-600">•</span>
                <span className={`inline-flex items-center gap-1 font-semibold ${isOpenNow ? 'text-emerald-400' : 'text-amber-400'}`}>
                  <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
                  {isOpenNow ? (language === 'ar' ? 'مفتوح الآن' : 'Open Now') : (language === 'ar' ? 'يفتح 1:00 م' : 'Opens 1 PM')}
                </span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'text-yellow-400 bg-zinc-800/80 shadow-sm border border-zinc-700/50'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800/40'
                  }`}
                >
                  {language === 'ar' ? link.labelAr : link.labelEn}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Primary WhatsApp CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switcher */}
            <button
              id="nav-language-toggle-btn"
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 hover:text-white text-xs font-bold border border-zinc-700/60 transition-colors flex items-center gap-1.5"
              title={language === 'en' ? 'التحويل للعربية' : 'Switch to English'}
            >
              <Languages className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">{language === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {/* Cart / WhatsApp Order Drawer Trigger */}
            <button
              id="nav-cart-trigger-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 sm:px-3 sm:py-2 rounded-xl bg-zinc-800/90 hover:bg-zinc-700 text-zinc-100 border border-zinc-700/70 transition-colors flex items-center gap-2"
              aria-label="View Order Cart"
            >
              <ShoppingBag className="w-4 h-4 text-yellow-400" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  {cartCount}
                </span>
              )}
              <span className="hidden lg:inline text-xs font-bold">
                {language === 'ar' ? 'الطلبات' : 'Order'}
              </span>
            </button>

            {/* Admin CMS Button */}
            <button
              id="nav-admin-cms-btn"
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 hover:text-amber-300 border border-amber-500/40 text-xs font-bold transition-all shadow-sm shadow-amber-950/40"
              title="Customize Menu, Prices & Website Content"
              aria-label="Open CMS Dashboard"
            >
              <Settings className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">{language === 'ar' ? 'لوحة التحكم' : 'Dashboard'}</span>
            </button>

            {/* Primary Order on WhatsApp CTA */}
            <a
              id="nav-whatsapp-cta-btn"
              href={getGeneralOrderWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold text-sm shadow-lg shadow-emerald-900/40 hover:shadow-emerald-900/60 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{language === 'ar' ? 'اطلب بالواتساب' : 'Order on WhatsApp'}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              id="nav-mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-zinc-800/80 text-zinc-300 hover:text-white border border-zinc-700/50"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-menu"
          className="md:hidden bg-[#18181b]/98 border-b border-zinc-800 px-4 pt-3 pb-6 space-y-3 shadow-2xl backdrop-blur-xl animate-in slide-in-from-top-4 duration-200"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map(link => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between ${
                    isActive
                      ? 'bg-zinc-800 text-yellow-400 border border-zinc-700'
                      : 'text-zinc-200 hover:bg-zinc-800/50'
                  }`}
                >
                  <span>{language === 'ar' ? link.labelAr : link.labelEn}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-yellow-400"></span>}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-zinc-800/80 space-y-2">
            <a
              id="mobile-whatsapp-cta-btn"
              href={getGeneralOrderWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 text-white font-bold text-base shadow-lg shadow-emerald-900/40"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>{language === 'ar' ? 'اطلب عبر الواتساب (0510410245)' : 'Order on WhatsApp (0510410245)'}</span>
            </a>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                id="mobile-call-nav-btn"
                href={`tel:${restaurantInfo.phone}`}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-800 text-zinc-200 font-semibold text-sm border border-zinc-700"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{language === 'ar' ? 'اتصل بنا' : 'Call Us'}</span>
              </a>

              <button
                id="mobile-menu-download-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleNavClick('menu');
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-800 text-zinc-200 font-semibold text-sm border border-zinc-700"
              >
                <Utensils className="w-4 h-4 text-yellow-400" />
                <span>{language === 'ar' ? 'المنيو' : 'View Menu'}</span>
              </button>
            </div>

            {/* Mobile Owner Dashboard Button */}
            <button
              id="mobile-admin-dashboard-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsAdminOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 font-bold text-sm border border-amber-500/40"
            >
              <Settings className="w-4 h-4 text-amber-400" />
              <span>{language === 'ar' ? '⚙️ لوحة التحكم وتعديل المنيو والأسعار' : '⚙️ Owner Dashboard (Edit Menu & Prices)'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
