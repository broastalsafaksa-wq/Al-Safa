import React from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { X, Download, Printer, FileText, Phone, MapPin, Sparkles } from 'lucide-react';

export const MenuDownloadModal: React.FC = () => {
  const {
    isMenuDownloadOpen,
    setIsMenuDownloadOpen,
    restaurantInfo,
    menuItems,
    categories,
    language
  } = useRestaurant();

  if (!isMenuDownloadOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={() => setIsMenuDownloadOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-[#18181b] border border-zinc-700 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/90 no-print">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <FileText className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">
                {language === 'ar' ? 'منيو بروستد الصفا الكامل' : 'Broast Al Safa Full Menu'}
              </h3>
              <p className="text-xs text-zinc-400">
                {language === 'ar' ? 'النسخة الرقمية القابلة للطباعة والتحميل' : 'Digital printable and downloadable menu'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white border border-zinc-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
              title="Print Menu"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">{language === 'ar' ? 'طباعة' : 'Print'}</span>
            </button>

            {restaurantInfo.menuPdfUrl && (
              <a
                href={restaurantInfo.menuPdfUrl}
                download="Broast_Al_Safa_Menu.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-black flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">{language === 'ar' ? 'تحميل PDF' : 'Download PDF'}</span>
              </a>
            )}

            <button
              onClick={() => setIsMenuDownloadOpen(false)}
              className="p-2 text-zinc-400 hover:text-white rounded-xl hover:bg-zinc-800"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Printable Formatted Menu Canvas */}
        <div id="printable-menu-content" className="p-6 sm:p-8 overflow-y-auto space-y-8 bg-zinc-950 text-white">
          
          {/* Header Brand */}
          <div className="text-center pb-6 border-b border-zinc-800 space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 mx-auto flex items-center justify-center text-2xl font-black text-black">
              🍗
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-yellow-400 tracking-tight">
              {restaurantInfo.name} — {restaurantInfo.nameAr}
            </h2>
            <p className="text-sm font-bold text-red-400">
              {language === 'ar' ? restaurantInfo.taglineAr : restaurantInfo.tagline}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-400 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Al Khobar Al Janubiyah (21st St)
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                WhatsApp / Call: {restaurantInfo.phone}
              </span>
            </div>
          </div>

          {/* Categorized Menu Items */}
          <div className="space-y-8">
            {categories.map((cat) => {
              const catItems = menuItems.filter(m => m.categoryId === cat.id);
              if (catItems.length === 0) return null;

              return (
                <div key={cat.id} className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-amber-500/40 pb-2">
                    <span className="text-amber-400 text-lg">✦</span>
                    <h3 className="text-lg font-black text-amber-400 uppercase tracking-wider">
                      {language === 'ar' ? cat.nameAr : cat.nameEn}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {catItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800/80 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="font-bold text-sm text-white flex items-center gap-2">
                            <span>{language === 'ar' ? item.nameAr : item.nameEn}</span>
                            {item.isSpicy && <span className="text-[10px] text-red-400">🌶️</span>}
                          </div>
                          <p className="text-xs text-zinc-400 line-clamp-2">
                            {language === 'ar' ? item.descriptionAr : item.descriptionEn}
                          </p>
                        </div>
                        <div className="text-sm font-black text-yellow-400 whitespace-nowrap bg-zinc-800 px-2.5 py-1 rounded-lg">
                          {item.price} SAR
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer note */}
          <div className="pt-6 border-t border-zinc-800 text-center space-y-1 text-xs text-zinc-400">
            <p className="font-bold text-zinc-300">
              {language === 'ar' ? 'ساعات العمل: 1:00 ظهراً – 2:00 صباحاً (يومياً)' : 'Opening Hours: 1:00 PM – 2:00 AM (Daily)'}
            </p>
            <p>
              {language === 'ar'
                ? 'للطلب السريع عبر الواتساب: 0510410245 | الخبر، المملكة العربية السعودية'
                : 'For Fast WhatsApp Ordering: 0510410245 | Al Khobar, Saudi Arabia'}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
