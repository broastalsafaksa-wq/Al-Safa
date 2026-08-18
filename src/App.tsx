import React, { useState, useEffect } from 'react';
import { RestaurantProvider, useRestaurant } from './context/RestaurantContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { FeaturedMenu } from './components/FeaturedMenu';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { LocationHoursSection } from './components/LocationHoursSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { CartModal } from './components/CartModal';
import { ItemDetailModal } from './components/ItemDetailModal';
import { MenuDownloadModal } from './components/MenuDownloadModal';
import { AdminModal } from './components/AdminModal';

const MainContent: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'favorites', 'menu', 'about', 'gallery', 'location', 'contact'];
      const scrollPos = window.scrollY + 250;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId === 'favorites' ? 'menu' : sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToMenu = () => {
    setActiveSection('menu');
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black">
      {/* Navigation Bar */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* 1. Hero Section */}
      <HeroSection onViewMenuClick={scrollToMenu} />

      {/* 2. Homepage Features Section */}
      <FeaturesSection />

      {/* 3. Featured Menu / Our Favorites Section */}
      <FeaturedMenu onViewAllMenu={scrollToMenu} />

      {/* 4. Full Menu & Category Tabs */}
      <MenuSection />

      {/* 5. About & Our Story Timeline */}
      <AboutSection />

      {/* 6. Food & Restaurant Photo Gallery */}
      <GallerySection />

      {/* 7. Location & Opening Hours (Google Maps) */}
      <LocationHoursSection />

      {/* 8. Contact Cards & WhatsApp Form */}
      <ContactSection />

      {/* 9. Footer */}
      <Footer onNavClick={handleNavClick} />

      {/* Floating WhatsApp Bubble & Fixed Mobile Action Bar */}
      <FloatingActions onMenuClick={scrollToMenu} />

      {/* Modals */}
      <CartModal />
      <ItemDetailModal />
      <MenuDownloadModal />
      <AdminModal />
    </div>
  );
};

export default function App() {
  return (
    <RestaurantProvider>
      <MainContent />
    </RestaurantProvider>
  );
}
