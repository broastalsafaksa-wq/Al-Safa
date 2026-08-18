import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { Image as ImageIcon, X, Eye } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { language, galleryItems } = useRestaurant();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string } | null>(null);

  // Extract unique categories from gallery items + 'All'
  const categories = ['All', ...Array.from(new Set(galleryItems.map(item => item.category)))];

  const filteredGallery = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="gallery" className="py-20 bg-[#141417] border-t border-zinc-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'معرض الصور' : 'Visual Gallery'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white">
            {language === 'ar' ? 'أطباقنا وأجواء المطعم' : 'Food & Restaurant Gallery'}
          </h2>

          <p className="text-zinc-400 text-sm">
            {language === 'ar'
              ? 'لقطات حية من مطعم بروستد الصفا في الخبر ووجباتنا المقرمشة المحضرة بكل حب.'
              : 'A glimpse of our delicious golden broast meals, loaded burgers, and our Al Khobar location.'}
          </p>

          {/* Filter Pills */}
          <div className="flex justify-center gap-2 pt-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-amber-500 text-black shadow-md'
                    : 'bg-[#1A1A1E] text-zinc-300 hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                {cat === 'All' ? (language === 'ar' ? 'الكل' : 'All') :
                 cat === 'Food' ? (language === 'ar' ? 'الأطباق' : 'Food') :
                 cat === 'Restaurant' ? (language === 'ar' ? 'المطعم' : 'Restaurant') :
                 (language === 'ar' ? 'المشروبات' : 'Drinks')}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage({ url: item.image, title: language === 'ar' ? item.titleAr : item.title })}
              className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 cursor-pointer group shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <div className="flex items-center justify-between text-white">
                  <span className="text-xs font-bold line-clamp-1">
                    {language === 'ar' ? item.titleAr : item.title}
                  </span>
                  <Eye className="w-4 h-4 text-amber-400 shrink-0" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-700 shadow-2xl" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={lightboxImage.url}
              alt={lightboxImage.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain"
            />
            <div className="p-4 bg-zinc-950 text-center text-sm font-bold text-zinc-200">
              {lightboxImage.title}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
