import { MenuItem, MenuCategory, RestaurantInfo, HomepageContent, AboutContent, StoryMilestone, GalleryItem, AboutValueItem } from '../types';

// Import local high-resolution generated restaurant assets
import heroImage from '../assets/images/broast_hero_platter_1787066940014.jpg';
import shopExteriorImage from '../assets/images/broast_shop_exterior_1787067029287.jpg';
import broastMealImage from '../assets/images/crispy_broast_meal_1787066958961.jpg';
import burgerImage from '../assets/images/crispy_chicken_burger_1787066972118.jpg';
import loadedFriesImage from '../assets/images/loaded_cheese_fries_1787066985853.jpg';
import wrapImage from '../assets/images/crispy_chicken_wrap_1787067007082.jpg';
import stripsImage from '../assets/images/crispy_chicken_strips_1787067046975.jpg';
import drinksImage from '../assets/images/refreshing_drinks_1787067063341.jpg';

export const INITIAL_CATEGORIES: MenuCategory[] = [
  {
    id: 'broasted-chicken',
    nameEn: 'Broasted & Chicken',
    nameAr: 'بروستد ووجبات الدجاج',
    icon: 'Drumstick'
  },
  {
    id: 'burgers',
    nameEn: 'Burgers & Meals',
    nameAr: 'البرجر والوجبات',
    icon: 'Flame'
  },
  {
    id: 'sandwiches',
    nameEn: 'Sandwiches & Wraps',
    nameAr: 'الساندوتشات واللفائف',
    icon: 'UtensilsCrossed'
  },
  {
    id: 'seafood',
    nameEn: 'Fish & Seafood',
    nameAr: 'المأكولات البحرية والسمك',
    icon: 'Fish'
  },
  {
    id: 'sides',
    nameEn: 'Sides & Sauces',
    nameAr: 'المقبلات والبطاطس والصوصات',
    icon: 'Sparkles'
  }
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // ==========================================
  // 1. BROASTED & CHICKEN MEALS
  // ==========================================
  {
    id: 'item-delicious-broast-4pcs',
    nameEn: 'Delicious Broast (4 Pcs)',
    nameAr: 'بروست دجاج (٤قطع)',
    descriptionEn: '4 pieces of golden crispy broasted chicken served with hot fries, warm bun, garlic sauce, and tomato ketchup.',
    descriptionAr: '4 قطع بروستد دجاج ذهبي مقرمش مع بطاطس مقلية، خبز طازج، ثومية وكاتشب.',
    price: 19,
    categoryId: 'broasted-chicken',
    image: broastMealImage,
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 922,
    macros: { carbs: '14g', fat: '62g', protein: '76.4g' },
    options: {
      spiciness: ['Normal', 'Spicy']
    }
  },
  {
    id: 'item-chicken-broast-bucket-10pcs',
    nameEn: 'Chicken Broast Bucket',
    nameAr: 'بروست دجاج باكيت',
    descriptionEn: '10 pieces of crispy broasted chicken bucket served with family fries, buns, garlic sauces, and cold Pepsi.',
    descriptionAr: 'باكيت بروستد 10 قطع دجاج مقرمش شهي مع بطاطس عائلية، خبز، ثومية وبيبسي بارد.',
    price: 50,
    categoryId: 'broasted-chicken',
    image: heroImage,
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 922,
    options: {
      spiciness: ['Normal', 'Spicy']
    }
  },
  {
    id: 'item-chicken-nuggets-7pcs',
    nameEn: 'Chicken Nuggets (7 Pcs)',
    nameAr: 'نجتس دجاج (٧ قطع)',
    descriptionEn: '7 golden tender chicken nuggets served with french fries, warm bun, and dipping sauce.',
    descriptionAr: '7 قطع نجتس دجاج مقرمش وذهبي مع بطاطس مقلية، خبز وصوص ثوم شهي.',
    price: 17,
    categoryId: 'broasted-chicken',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 483,
    macros: { carbs: '33g', fat: '2.6g', protein: '15.3g' },
    options: {
      spiciness: ['Normal', 'Spicy']
    }
  },
  {
    id: 'item-chicken-nuggets-9pcs',
    nameEn: 'Chicken Nuggets (9 Pcs)',
    nameAr: 'نجتس دجاج (٩ قطع)',
    descriptionEn: '9 pieces of crispy chicken nuggets served with french fries, garlic toum, and warm bun.',
    descriptionAr: '9 قطع نجتس دجاج مقلية مقرمشة تقدم مع بطاطس مقلية وثومية وخبز.',
    price: 17,
    categoryId: 'broasted-chicken',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 473,
    macros: { carbs: '3.3g', fat: '2.6g', protein: '15.3g' },
    options: {
      spiciness: ['Normal', 'Spicy']
    }
  },
  {
    id: 'item-zinger-chicken-3pcs',
    nameEn: 'Zinger Chicken (3 Pcs)',
    nameAr: 'زنجر دجاج (٣ قطع)',
    descriptionEn: '3 pieces of spicy crunchy zinger chicken served with hot fries, soft bun, and garlic sauce.',
    descriptionAr: '3 قطع زنجر دجاج مقرمش وحار بالتتبيلة الخاصة مع بطاطس مقلية، خبز وثومية.',
    price: 18,
    categoryId: 'broasted-chicken',
    image: stripsImage,
    isPopular: true,
    isSpicy: true,
    isAvailable: true,
    calories: 684,
    macros: { carbs: '33g', fat: '7g', protein: '15g' },
    options: {
      spiciness: ['Normal', 'Spicy']
    }
  },
  {
    id: 'item-dinner-box',
    nameEn: 'Dinner Box',
    nameAr: 'وجبة عشاء',
    descriptionEn: 'Generous dinner box meal with crispy chicken pieces, fries, warm bun, garlic toum, and cold Pepsi.',
    descriptionAr: 'وجبة عشاء متكاملة من قطع الدجاج المقرمشة مع بطاطس، خبز، ثومية ومشروب بيبسي.',
    price: 22,
    categoryId: 'broasted-chicken',
    image: broastMealImage,
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 780,
    macros: { carbs: '3.3g', fat: '2.6g', protein: '15.3g' },
    options: {
      spiciness: ['Normal', 'Spicy']
    }
  },
  {
    id: 'item-chicken-strips',
    nameEn: 'Chicken Strips',
    nameAr: 'شرائح دجاج',
    descriptionEn: 'Tender marinated chicken breast strips fried to crunchy perfection, served with fries and dips.',
    descriptionAr: 'شرائح صدور دجاج طرية ومقرمشة متبلة بعناية تقدم مع بطاطس مقلية وصوصات مميزة.',
    price: 18,
    categoryId: 'broasted-chicken',
    image: stripsImage,
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 61,
    macros: { carbs: '9g', fat: '6g', protein: '12g' }
  },
  {
    id: 'item-shish-kebab-meal',
    nameEn: 'Shish Kebab',
    nameAr: 'شيش كباب دجاج',
    descriptionEn: 'Grilled spiced chicken shish kebab skewers served with french fries, garlic toum, and warm bread.',
    descriptionAr: 'أسياخ شيش كباب دجاج مشوي ومتبل بالبهارات يقدم مع بطاطس مقلية وثومية وخبز.',
    price: 17,
    categoryId: 'broasted-chicken',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 529,
    macros: { carbs: '25g', fat: '3g', protein: '16g' }
  },

  // ==========================================
  // 2. FISH & SEAFOOD MEALS
  // ==========================================
  {
    id: 'item-fish-nuggets-7pcs',
    nameEn: 'Fish Nuggets (7 Pcs)',
    nameAr: 'مسحب سمك (٧ قطع)',
    descriptionEn: '7 pieces of crispy breaded golden fish nuggets served with fries, warm bun, and garlic sauce.',
    descriptionAr: '7 قطع مسحب سمك مقلي مقرمش يقدم مع بطاطس مقلية ساخنة، خبز وصوص ثوم.',
    price: 17,
    categoryId: 'seafood',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 473,
    macros: { carbs: '33g', fat: '7.6g', protein: '10g' },
    options: {
      spiciness: ['Normal', 'Spicy']
    }
  },
  {
    id: 'item-fish-fillet',
    nameEn: 'Fish Fillet',
    nameAr: 'سمك فيلة',
    descriptionEn: 'Crispy fried fish fillet meal served with golden french fries, soft bun, and dipping sauce.',
    descriptionAr: 'وجبة فيليه سمك مقرمش ومقلي بالخلطة الخاصة مع بطاطس مقلية، خبز وصوص شهي.',
    price: 25,
    categoryId: 'seafood',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 232,
    macros: { carbs: '17g', fat: '12g', protein: '15g' }
  },
  {
    id: 'item-shrimp',
    nameEn: 'Shrimp',
    nameAr: 'جمبري',
    descriptionEn: 'Crispy golden fried jumbo shrimp meal served with hot fries, warm bun, and seafood dipping sauce.',
    descriptionAr: 'وجبة جمبري مقلي ومقرمش بالتتبيلة البحرية الخاصة مع بطاطس مقلية، خبز وثومية.',
    price: 25,
    categoryId: 'seafood',
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 1182,
    macros: { carbs: '0.6g', fat: '2.8g', protein: '15g' },
    options: {
      spiciness: ['Normal', 'Spicy']
    }
  },

  // ==========================================
  // 3. BURGERS & BURGER MEALS
  // ==========================================
  {
    id: 'item-cheese-burger-meal',
    nameEn: 'Cheese Burger Meal',
    nameAr: 'وجبة برجر دجاج بالجبن',
    descriptionEn: 'Crispy chicken cheese burger served with french fries, garlic dip, and cold Pepsi.',
    descriptionAr: 'وجبة برجر دجاج بالجبنة الذائبة مع بطاطس مقلية مقرمشة ومشروب بيبسي.',
    price: 13,
    categoryId: 'burgers',
    image: burgerImage,
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 1080,
    macros: { carbs: '5.2g', fat: '5.7g', protein: '70g' }
  },
  {
    id: 'item-grilled-beef-burger-meal',
    nameEn: 'Grilled Beef Burger Meal',
    nameAr: 'وجبة برجر لحم مشوي',
    descriptionEn: 'Flame-grilled seasoned beef burger with fresh lettuce and tomato, served with fries and Pepsi.',
    descriptionAr: 'وجبة برجر لحم مشوي على الفحم مع خس وطماطم، تقدم مع بطاطس مقلية وبيبسي.',
    price: 15,
    categoryId: 'burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 510,
    macros: { carbs: '51g', fat: '55g', protein: '55g' }
  },
  {
    id: 'item-grilled-chicken-burger-meal',
    nameEn: 'Grilled Chicken Burger Meal',
    nameAr: 'وجبة برجر دجاج مشوي',
    descriptionEn: 'Juicy spiced grilled chicken burger with fresh lettuce, served with fries and cold Pepsi.',
    descriptionAr: 'وجبة برجر دجاج مشوي ومتبل مع خس ومايونيز، تقدم مع بطاطس مقلية وبيبسي.',
    price: 15,
    categoryId: 'burgers',
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 524,
    macros: { carbs: '35g', fat: '20g', protein: '36g' }
  },
  {
    id: 'item-zinger-burger-meal',
    nameEn: 'Zinger Burger Meal',
    nameAr: 'وجبة برجر زنجر',
    descriptionEn: 'Spicy crunchy zinger fried chicken burger meal served with french fries, garlic dip, and Pepsi.',
    descriptionAr: 'وجبة برجر زنجر دجاج حار ومقرمش مع بطاطس مقلية ذهبية، ثومية ومشروب بيبسي.',
    price: 15,
    categoryId: 'burgers',
    image: burgerImage,
    isPopular: true,
    isSpicy: true,
    isAvailable: true,
    calories: 214,
    macros: { carbs: '15g', fat: '46g', protein: '39g' }
  },
  {
    id: 'item-grilled-double-burger-meal',
    nameEn: 'Grilled Double Beef/Chicken Burger Meal',
    nameAr: 'وجبة دبل برجر لحم/دجاج مشوي',
    descriptionEn: 'Double grilled patties (choice of beef or chicken) with melted cheese, fries, and cold Pepsi.',
    descriptionAr: 'وجبة دبل برجر مشوي مضاعف (لحم أو دجاج) مع جبن ذائب، بطاطس مقلية وبيبسي.',
    price: 19,
    categoryId: 'burgers',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 472,
    macros: { carbs: '66g', fat: '14g', protein: '19g' }
  },
  {
    id: 'item-double-chicken-burger-meal',
    nameEn: 'Double Chicken Burger Meal',
    nameAr: 'وجبة دبل برجر دجاج',
    descriptionEn: 'Double crispy chicken burger with melted cheddar cheese slice, served with fries and Pepsi.',
    descriptionAr: 'وجبة دبل برجر دجاج مقرمش بطبقتين مع شريحة جبنة، بطاطس مقلية ومشروب بيبسي.',
    price: 17,
    categoryId: 'burgers',
    image: burgerImage,
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 753,
    macros: { carbs: '103g', fat: '20g', protein: '17g' }
  },
  {
    id: 'item-cheese-burger-single',
    nameEn: 'Cheese Burger',
    nameAr: 'برجر دجاج بالجبن',
    descriptionEn: 'Crispy chicken burger patty with melted cheddar cheese in a toasted sesame bun.',
    descriptionAr: 'شريحة برجر دجاج مقرمشة مع جبنة الشيدر الذائبة في خبز سمسم طازج.',
    price: 8,
    categoryId: 'burgers',
    image: burgerImage,
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 1080,
    macros: { carbs: '47g', fat: '5.8g', protein: '72g' }
  },
  {
    id: 'item-grilled-beef-burger-single',
    nameEn: 'Grilled Beef Burger',
    nameAr: 'برجر لحم مشوي',
    descriptionEn: 'Juicy flame-grilled beef burger patty with fresh tomato, lettuce, and special burger sauce.',
    descriptionAr: 'شريحة برجر لحم مشوي على اللهب مع طماطم، خس وصوص البرجر الخاص.',
    price: 10,
    categoryId: 'burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 330,
    macros: { carbs: '35g', fat: '26g', protein: '27g' }
  },
  {
    id: 'item-grilled-chicken-burger-single',
    nameEn: 'Grilled Chicken Burger',
    nameAr: 'برجر دجاج مشوي',
    descriptionEn: 'Tender marinated grilled chicken breast fillet with crisp lettuce and creamy sauce.',
    descriptionAr: 'فيليه صدر دجاج مشوي ومتبل مع خس مقرمش وصلصة شهية.',
    price: 10,
    categoryId: 'burgers',
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 330,
    macros: { carbs: '35g', fat: '26g', protein: '27g' }
  },
  {
    id: 'item-zinger-burger-single',
    nameEn: 'Zinger Burger',
    nameAr: 'برجر زنجر',
    descriptionEn: 'Crunchy spicy zinger fried chicken breast fillet with shredded lettuce and fiery sauce.',
    descriptionAr: 'فيليه دجاج زنجر مقرمش وحار مع خس طازج وصلصة الزنجر الحارة.',
    price: 10,
    categoryId: 'burgers',
    image: burgerImage,
    isPopular: true,
    isSpicy: true,
    isAvailable: true,
    calories: 214,
    macros: { carbs: '15g', fat: '46g', protein: '39g' }
  },
  {
    id: 'item-grilled-double-burger-single',
    nameEn: 'Grilled Double Beef/Chicken Burger',
    nameAr: 'دبل برجر دجاج / لحم مشوي',
    descriptionEn: 'Double stack grilled patties (choice of beef or chicken) with melted cheese and sauce.',
    descriptionAr: 'طبقتان من البرجر المشوي الشهي (لحم أو دجاج) مع جبن ذائب وصوص.',
    price: 14,
    categoryId: 'burgers',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 472,
    macros: { carbs: '66g', fat: '14g', protein: '19g' }
  },
  {
    id: 'item-double-chicken-burger-single',
    nameEn: 'Double Chicken Burger',
    nameAr: 'دبل برجر دجاج',
    descriptionEn: 'Two crispy fried chicken patties stacked with melted cheese and fresh crisp lettuce.',
    descriptionAr: 'شريحتان من دجاج البرجر المقرمش مع جبنة ذائبة وخس طازج.',
    price: 12,
    categoryId: 'burgers',
    image: burgerImage,
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 576,
    macros: { carbs: '61g', fat: '16g', protein: '55g' }
  },
  {
    id: 'item-kids-burger',
    nameEn: 'Kids Burger',
    nameAr: 'برجر أطفال',
    descriptionEn: 'Mild, tender chicken burger specially crafted in a soft bun for kids.',
    descriptionAr: 'برجر دجاج خفيف ولذيذ محضر في خبز طري خصيصاً لوجبات الأطفال.',
    price: 7,
    categoryId: 'burgers',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 529,
    macros: { carbs: '25g', fat: '3g', protein: '16g' }
  },

  // ==========================================
  // 4. SANDWICHES & WRAPS
  // ==========================================
  {
    id: 'item-chicken-nuggets-sandwich-meal',
    nameEn: 'Chicken Nuggets Sandwich Meal',
    nameAr: 'وجبة سندويتش مسحب دجاج',
    descriptionEn: 'Chicken nuggets submarine roll sandwich served with french fries and cold Pepsi.',
    descriptionAr: 'وجبة سندويتش مسحب دجاج في خبز صامولي مع بطاطس مقلية ومشروب بيبسي.',
    price: 13,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 473,
    macros: { carbs: '57g', fat: '20g', protein: '19g' }
  },
  {
    id: 'item-chicken-fillet-sandwich-meal',
    nameEn: 'Chicken Fillet Sandwich Meal',
    nameAr: 'وجبة سندويتش فيليه دجاج',
    descriptionEn: 'Crispy chicken fillet sub sandwich meal served with golden french fries and Pepsi.',
    descriptionAr: 'وجبة سندويتش فيليه دجاج مقرمش في خبز صامولي مع بطاطس ومشروب بيبسي.',
    price: 13,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 515,
    macros: { carbs: '39g', fat: '21g', protein: '24g' }
  },
  {
    id: 'item-chicken-nuggets-sandwich-single',
    nameEn: 'Chicken Nuggets Sandwich',
    nameAr: 'سندويش مسحب دجاج',
    descriptionEn: 'Crispy chicken nuggets layered in a long soft roll with garlic toum and pickles.',
    descriptionAr: 'سندويش مسحب دجاج مقرمش في خبز صامولي مع ثومية ومخلل.',
    price: 9,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 296,
    macros: { carbs: '14g', fat: '20g', protein: '15g' }
  },
  {
    id: 'item-chicken-fillet-sandwich-single',
    nameEn: 'Chicken Fillet Sandwich',
    nameAr: 'سندويش فيليه دجاج',
    descriptionEn: 'Golden fried chicken fillet in a soft sub roll with crisp lettuce and sauce.',
    descriptionAr: 'سندويش فيليه دجاج ذهبي ومقرمش في خبز صامولي مع خس ومايونيز.',
    price: 9,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 400,
    macros: { carbs: '45g', fat: '13g', protein: '14g' }
  },
  {
    id: 'item-shish-kebab-sandwich-meal',
    nameEn: 'Shish Kebab Sandwich Meal',
    nameAr: 'سندويتش شيش كباب وجبة',
    descriptionEn: 'Grilled seasoned chicken shish kebab sandwich served with french fries and Pepsi.',
    descriptionAr: 'وجبة سندويتش شيش كباب دجاج مشوي مع بطاطس مقلية ذهبية ومشروب بيبسي.',
    price: 13,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 577,
    macros: { carbs: '68g', fat: '20g', protein: '24g' }
  },
  {
    id: 'item-small-chicken-fillet-sandwich',
    nameEn: 'Small Chicken Fillet Sandwich',
    nameAr: 'سندويش فيليه دجاج صغير',
    descriptionEn: 'Snack-sized crispy chicken fillet sandwich in a soft bun with signature sauce.',
    descriptionAr: 'سندويش فيليه دجاج صغير مقرمش ولذيذ مناسب كوجبة خفيفة سريعة.',
    price: 6,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 529,
    macros: { carbs: '25g', fat: '3g', protein: '16g' }
  },
  {
    id: 'item-chicken-tortilla-sandwich-meal',
    nameEn: 'Chicken Tortilla Sandwich Meal',
    nameAr: 'وجبة سندويتش تورتيلا دجاج',
    descriptionEn: 'Toasted chicken tortilla wrap meal served with fries, garlic dip, and cold Pepsi.',
    descriptionAr: 'وجبة لفائف خبز التورتيلا بحشوة الدجاج المقرمش مع بطاطس وثومية وبيبسي.',
    price: 14,
    categoryId: 'sandwiches',
    image: wrapImage,
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 705,
    macros: { carbs: '100.2g', fat: '3g', protein: '34.4g' }
  },
  {
    id: 'item-chicken-tortilla-sandwich-single',
    nameEn: 'Chicken Tortilla Sandwich',
    nameAr: 'سندويش تورتيلا دجاج',
    descriptionEn: 'Crispy chicken strips wrapped in a warm toasted tortilla with lettuce, cheese, and special sauce.',
    descriptionAr: 'سندويش تورتيلا ملفوف ومحمص بحشوة الدجاج المقرمش، الخس والجبن والصوص.',
    price: 10,
    categoryId: 'sandwiches',
    image: wrapImage,
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 529,
    macros: { carbs: '67g', fat: '9g', protein: '32g' }
  },
  {
    id: 'item-shrimps-sandwich-meal',
    nameEn: 'Shrimps Sandwich Meal',
    nameAr: 'وجبة سندويتش جمبري',
    descriptionEn: 'Crispy fried shrimp submarine sandwich meal served with golden fries and cold Pepsi.',
    descriptionAr: 'وجبة سندويتش جمبري مقلي ومقرمش مع بطاطس مقلية ذهبية ومشروب بيبسي.',
    price: 13,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 692,
    macros: { carbs: '81g', fat: '21g', protein: '26g' }
  },
  {
    id: 'item-fish-nuggets-sandwich-single',
    nameEn: 'Fish Nuggets Sandwich',
    nameAr: 'ساندوتش قطع السمك',
    descriptionEn: 'Golden fried fish nuggets in a sub roll with tartar sauce and fresh lettuce.',
    descriptionAr: 'ساندوتش قطع مسحب السمك الذهبي المقلي في صامولي مع صوص التارتار والخس.',
    price: 9,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 296,
    macros: { carbs: '14g', fat: '20g', protein: '15g' }
  },
  {
    id: 'item-shrimps-sandwich-single',
    nameEn: 'Shrimps Sandwich',
    nameAr: 'سندويش جمبري',
    descriptionEn: 'Crispy breaded fried shrimp in a long sub roll with seafood sauce and lettuce.',
    descriptionAr: 'سندويش جمبري مقرمش في خبز صامولي مع صوص بحري شهي وخس.',
    price: 9,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 400,
    macros: { carbs: '45g', fat: '13g', protein: '14g' }
  },
  {
    id: 'item-shish-kebab-sandwich-single',
    nameEn: 'Shish Kebab Sandwich',
    nameAr: 'سندويتش شيش كباب',
    descriptionEn: 'Spiced grilled chicken shish kebab skewer served in warm bread with garlic toum.',
    descriptionAr: 'سندويتش شيش كباب دجاج مشوي ومتبل مع ثومية في خبز ساخن.',
    price: 9,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 400,
    macros: { carbs: '26g', fat: '34g', protein: '19g' }
  },
  {
    id: 'item-club-sandwich',
    nameEn: 'Club Sandwich',
    nameAr: 'ساندوتش كلوب',
    descriptionEn: 'Triple-decker toasted club sandwich layered with chicken, egg, cheese, and tomato, served with fries.',
    descriptionAr: 'ساندوتش كلوب مميز ثلاثي الطبقات بالدجاج، البيض، الجبن والطماطم مع بطاطس مقلية.',
    price: 17,
    categoryId: 'sandwiches',
    image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 1070,
    macros: { carbs: '5g', fat: '3g', protein: '16g' }
  },

  // ==========================================
  // 5. SIDES, FRIES & SAUCES
  // ==========================================
  {
    id: 'item-chicken-fries',
    nameEn: 'Chicken Fries',
    nameAr: 'تشيكن فريز',
    descriptionEn: 'Crispy french fries loaded with golden fried chicken bites and melted cheddar cheese sauce in a cup.',
    descriptionAr: 'كوب بطاطس مقلية مقرمشة محملة بقطع الدجاج المقرمش ومغطاة بصوص جبنة الشيدر الذائبة.',
    price: 17,
    categoryId: 'sides',
    image: loadedFriesImage,
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 1070,
    macros: { carbs: '5g', fat: '3g', protein: '16g' }
  },
  {
    id: 'item-hummoos',
    nameEn: 'Hummoos',
    nameAr: 'حمص',
    descriptionEn: 'Traditional smooth and velvety authentic hummus dip topped with olive oil.',
    descriptionAr: 'صحن حمص ناعم وكريمي محضر بالطريقة التقليدية مع زيت الزيتون الصافي.',
    price: 4,
    categoryId: 'sides',
    image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 529,
    macros: { carbs: '5g', fat: '2.6g', protein: '18g' }
  },
  {
    id: 'item-french-fries-with-cheese',
    nameEn: 'French Fries With Cheese',
    nameAr: 'بطاطس بالجبن',
    descriptionEn: 'Hot crispy golden french fries smothered in rich, velvety warm melted cheddar cheese sauce.',
    descriptionAr: 'بطاطس مقلية ذهبية ومقرمشة مغطاة بصوص جبنة الشيدر الغنية والشهية.',
    price: 10,
    categoryId: 'sides',
    image: loadedFriesImage,
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 100,
    macros: { carbs: '5g', fat: '2.6g', protein: '18g' }
  },
  {
    id: 'item-onion-rings',
    nameEn: 'Onion Rings',
    nameAr: 'حلقات البصل',
    descriptionEn: 'Crispy golden battered whole onion rings fried to crunchy perfection.',
    descriptionAr: 'حلقات بصل مقلية ومقرمشة متبلة ومقلية بعناية حتى تكتسب اللون الذهبي الشهي.',
    price: 8,
    categoryId: 'sides',
    image: 'https://images.unsplash.com/photo-1639024471287-035186f55a1c?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 523,
    macros: { carbs: '5g', fat: '2.6g', protein: '18g' }
  },
  {
    id: 'item-french-fries',
    nameEn: 'French Fries',
    nameAr: 'بطاطس',
    descriptionEn: 'Hot, salted crispy golden french fries. Regular size 5 SAR / Large size 14 SAR.',
    descriptionAr: 'أصابع بطاطس مقلية ذهبية مقرمشة وساخنة. الحجم العادي 5 ريال / الحجم الكبير 14 ريال.',
    price: 5,
    categoryId: 'sides',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 100,
    macros: { carbs: '6g', fat: '3g', protein: '16g' },
    options: {
      sizes: [
        { name: 'Regular (عادي)', extraPrice: 0 },
        { name: 'Large (كبير)', extraPrice: 9 }
      ]
    }
  },
  {
    id: 'item-spring-roll',
    nameEn: 'Spring Roll',
    nameAr: 'سبرنج رول',
    descriptionEn: 'Crispy fried vegetable spring rolls served with golden french fries and dipping sauce.',
    descriptionAr: 'لفائف سبرنج رول مقرمشة ومقلية تقدم مع بطاطس مقلية وصوص تغميس شهي.',
    price: 17,
    categoryId: 'sides',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 1070,
    macros: { carbs: '5g', fat: '3g', protein: '16g' }
  },
  {
    id: 'item-garlic-sauce',
    nameEn: 'Garlic Sauce',
    nameAr: 'ثوم',
    descriptionEn: 'Broast Al Safa signature whipped creamy garlic toum sauce cup, freshly made daily.',
    descriptionAr: 'علبة ثومية الصفا الكريمية الشهيرة والمخفوقة طازجة يومياً بأعلى جودة.',
    price: 1,
    categoryId: 'sides',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80',
    isPopular: true,
    isSpicy: false,
    isAvailable: true,
    calories: 92,
    macros: { carbs: '5g', fat: '3g', protein: '10g' }
  },
  {
    id: 'item-tomato-ketchup-sauce',
    nameEn: 'Tomato Ketchup Sauce',
    nameAr: 'كاتشب الطماطم',
    descriptionEn: 'Rich, classic tomato ketchup dipping sauce cup.',
    descriptionAr: 'علبة صوص كاتشب الطماطم الكلاسيكي اللذيذ.',
    price: 1,
    categoryId: 'sides',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80',
    isPopular: false,
    isSpicy: false,
    isAvailable: true,
    calories: 125,
    macros: { carbs: '5g', fat: '3g', protein: '6g' }
  }
];

export const INITIAL_RESTAURANT_INFO: RestaurantInfo = {
  name: 'Broast Al Safa',
  nameAr: 'بروستد الصفا',
  logoUrl: '',
  logoType: 'vector',
  tagline: 'Freshly Fried, Bold & Loaded.',
  taglineAr: 'مقلي طازج، نكهة قوية وقرمشة لا تقاوم.',
  alternativeTaglines: [
    'Crispy. Juicy. Seriously Delicious.',
    'Freshly Fried. Made to Crave.',
    'Big Taste. Freshly Fried.',
    'Crispy Goodness, Every Bite.',
    'Your Local Broast & Burger Spot.'
  ],
  phone: '0510410245',
  whatsappNumber: '0510410245',
  email: 'broastalsafa@gmail.com',
  address: '5016 حي, Al Khobar Al Janubiyah, EEDB7626, 7626 Al Khoubar, Al Khobar 34622',
  addressAr: '5016 حي الخبر الجنوبية، الشارع الحادي والعشرون (21st St)، 7626 الخبر 34622',
  googleMapsUrl: 'https://maps.app.goo.gl/bhfJheJykrVDcFbLA',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3576.7118314167156!2d50.2112443!3d26.2828453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49e83bd82c8dc5%3A0xb36f2f0a59bbbb36!2sBroast%20Al%20Safa!5e0!3m2!1sen!2ssa!4v1710000000000!5m2!1sen!2ssa',
  openingHoursEn: 'Sunday – Saturday | 1:00 PM – 2:00 AM',
  openingHoursAr: 'الأحد – السبت | 1:00 ظهراً – 2:00 بعد منتصف الليل',
  openTimeHour: 13, // 1 PM
  closeTimeHour: 2,  // 2 AM (next day)
  facebookUrl: 'https://facebook.com/broastalsafa',
  instagramUrl: 'https://instagram.com/broastalsafa',
  tiktokUrl: 'https://tiktok.com/@broastalsafa',
  menuPdfUrl: ''
};

export const INITIAL_HOMEPAGE: HomepageContent = {
  heroHeadingEn: 'Freshly Fried, Bold & Loaded.',
  heroHeadingAr: 'مقلي طازج، قرمشة ذهبية ونكهة غنية.',
  heroSubheadingEn: 'Crispy broasted chicken, juicy burgers, seafood and sides made fresh for every craving in Al Khobar.',
  heroSubheadingAr: 'دجاج بروستد مقرمش، برجر شهي، مأكولات بحرية ومقبلات لذيذة محضرة يومياً في قلب مدينة الخبر.',
  heroImage: heroImage,
  announcementTextEn: '🔥 Fast & Fresh WhatsApp Ordering | Serving Al Khobar with Pride! Call/WhatsApp: 0510410245',
  announcementTextAr: '🔥 اطلب عبر الواتساب فوراً بكل سهولة | نخدم أهل الخبر يومياً! للطلب: 0510410245',
  showAnnouncement: true
};

export const INITIAL_ABOUT: AboutContent = {
  titleEn: 'About Broast Al Safa',
  titleAr: 'عن بروستد الصفا',
  descriptionEn: 'Broast Al Safa is a Saudi-based local fast-food restaurant in Al Khobar, serving crispy broasted chicken, delicious burgers, sandwiches, sides and seafood. With around 5 years of experience, we focus on fresh preparation, bold flavors and a taste our customers can enjoy every time.',
  descriptionAr: 'بروستد الصفا هو مطعم وجبات سريعة محلي في مدينة الخبر بالمملكة العربية السعودية، يقدم الدجاج البروستد المقرمش والبرجر اللذيذ والساندوتشات والمأكولات البحرية والمقبلات. بخبرة تمتد لنحو 5 سنوات، نركز على التحضير الطازج والنكهات القوية التي يستمتع بها عملاؤنا في كل زيارة.',
  storyHeadingEn: '5 Years of Passion, Crunch & Flavor in Al Khobar',
  storyHeadingAr: '5 سنوات من الشغف والقرمشة والنكهة الأصيلة في الخبر',
  storyTextEn: 'From day one on 21st Street in Al Khobar Al Janubiyah, our mission has been straightforward: to serve hot, crunchy, tender chicken and irresistible burgers at fair, everyday prices. We never cut corners on quality, using custom marinations and frying only when ordered so every bite arrives hot, juicy, and packed with flavor.',
  storyTextAr: 'منذ انطلاقتنا في شارع 21 بالخبر الجنوبية، كانت غايتنا واضحة: تقديم دجاج طازج ساخن مقرمش من الخارج وطري من الداخل وبرجر شهي بأسعار مناسبة للجميع. نحرص دائماً على خلطاتنا الفريدة والقلي المباشر عند الطلب لضمان أعلى مستويات الطعم والجودة.',
  experienceYears: 5,
  shopPhoto: shopExteriorImage,
  values: [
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
  ]
};

export const INITIAL_STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 'mile-1',
    year: '2021',
    titleEn: 'The Beginning on 21st St',
    titleAr: 'الانطلاقة في شارع 21',
    descriptionEn: 'Broast Al Safa opened its doors in Al Khobar Al Janubiyah with a commitment to fresh, authentic broasted chicken.',
    descriptionAr: 'افتتح بروستد الصفا أبوابه في الخبر الجنوبية برؤية ترتكز على تقديم البروستد الطازج بالنكهة الأصلية.'
  },
  {
    id: 'mile-2',
    year: '2023',
    titleEn: 'Signature Spice Blends',
    titleAr: 'تطوير خلطة التوابل السرية',
    descriptionEn: 'Perfected our proprietary secret spice rub and handcrafted garlic toum that locals keep coming back for.',
    descriptionAr: 'ابتكار خلطة التوابل الحصرية وتطوير الثومية الكريمية الطازجة التي حازت على إعجاب أهل الخبر.'
  },
  {
    id: 'mile-3',
    year: '2024',
    titleEn: 'Loaded Burgers & Seafood',
    titleAr: 'إطلاق تشكيلة البرجر والبحريات',
    descriptionEn: 'Expanded the menu to include gourmet crispy chicken burgers, loaded cheddar fries, and golden crispy seafood.',
    descriptionAr: 'توسيع قائمة الطعام لتشمل برجر الدجاج المقرمش، بطاطس الجبنة الغنية، والجمبري والسمك المقرمش.'
  },
  {
    id: 'mile-4',
    year: '2026',
    titleEn: 'Seamless WhatsApp Ordering',
    titleAr: 'الطلب السريع عبر الواتساب',
    descriptionEn: 'Serving thousands of satisfied customers across Al Khobar with one-tap easy WhatsApp ordering.',
    descriptionAr: 'خدمة آلاف العملاء في الخبر مع تسهيل خدمة الطلب المباشر الفوري عبر تطبيق الواتساب.'
  }
];

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Broast Al Safa Storefront at Night',
    titleAr: 'واجهة مطعم بروستد الصفا ليلاً',
    image: shopExteriorImage,
    category: 'Restaurant'
  },
  {
    id: 'g-2',
    title: 'Signature Broasted Chicken Platter',
    titleAr: 'طبق البروستد الذهبي المقرمش',
    image: heroImage,
    category: 'Food'
  },
  {
    id: 'g-3',
    title: 'Delicious Broast 4-Piece Meal',
    titleAr: 'وجبة بروستد 4 قطع مع الثومية والبطاطس',
    image: broastMealImage,
    category: 'Food'
  },
  {
    id: 'g-4',
    title: 'Crispy Double Chicken Burger',
    titleAr: 'برجر دجاج كرسبي دبل بالجبنة',
    image: burgerImage,
    category: 'Food'
  },
  {
    id: 'g-5',
    title: 'Golden Cheddar Loaded Fries',
    titleAr: 'بطاطس مقلية محملة بجبنة الشيدر',
    image: loadedFriesImage,
    category: 'Food'
  },
  {
    id: 'g-6',
    title: 'Crispy Chicken Tortilla Wrap',
    titleAr: 'تويستر رول دجاج كرسبي',
    image: wrapImage,
    category: 'Food'
  },
  {
    id: 'g-7',
    title: 'Spicy Chicken Tenders & Strips',
    titleAr: 'ستربس دجاج مقرمش مع الصصوصات',
    image: stripsImage,
    category: 'Food'
  },
  {
    id: 'g-8',
    title: 'Refreshing Chilled Beverages',
    titleAr: 'مشروبات غازية وباردة منعشة',
    image: drinksImage,
    category: 'Drinks'
  }
];

export const GALLERY_ITEMS = INITIAL_GALLERY_ITEMS;
