export type CategoryId =
  | 'broasted-chicken'
  | 'burgers'
  | 'sandwiches'
  | 'seafood'
  | 'sides';

export interface MenuItem {
  id: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  price: number;
  categoryId: CategoryId;
  image: string;
  isPopular?: boolean;
  isSpicy?: boolean;
  isAvailable: boolean;
  calories?: number;
  macros?: {
    carbs?: string;
    fat?: string;
    protein?: string;
  };
  options?: {
    spiciness?: ('Normal' | 'Spicy' | 'Extra Spicy')[];
    sizes?: { name: string; extraPrice: number }[];
  };
}

export interface MenuCategory {
  id: CategoryId;
  nameEn: string;
  nameAr: string;
  icon: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedSpice?: string;
  selectedSize?: string;
  specialNotes?: string;
}

export interface RestaurantInfo {
  name: string;
  nameAr: string;
  logoUrl?: string;
  logoType?: 'vector' | 'image';
  tagline: string;
  taglineAr: string;
  alternativeTaglines: string[];
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  addressAr: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  openingHoursEn: string;
  openingHoursAr: string;
  openTimeHour: number; // 13 (1:00 PM)
  closeTimeHour: number; // 2 (2:00 AM next day)
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  menuPdfUrl: string;
}

export interface HomepageContent {
  heroHeadingEn: string;
  heroHeadingAr: string;
  heroSubheadingEn: string;
  heroSubheadingAr: string;
  heroImage: string;
  announcementTextEn: string;
  announcementTextAr: string;
  showAnnouncement: boolean;
}

export interface AboutValueItem {
  id: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export interface AboutContent {
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  storyHeadingEn: string;
  storyHeadingAr: string;
  storyTextEn: string;
  storyTextAr: string;
  experienceYears: number;
  shopPhoto: string;
  values?: AboutValueItem[];
}

export interface StoryMilestone {
  id?: string;
  year: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  titleAr: string;
  image: string;
  category: string; // 'Food' | 'Restaurant' | 'Drinks' | custom
}
