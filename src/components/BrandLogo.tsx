import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showText?: boolean;
  textPosition?: 'right' | 'bottom';
  badgeStyle?: 'white-circle' | 'minimal' | 'glow';
  customLogoUrl?: string;
  customLogoType?: 'vector' | 'image';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  textPosition = 'right',
  badgeStyle = 'white-circle',
  customLogoUrl,
  customLogoType
}) => {
  let contextLogoUrl = '';
  let contextLogoType: 'vector' | 'image' = 'vector';
  let restaurantNameEn = 'Broast Al Safa';
  let restaurantNameAr = '— بروست الصفاء —';

  try {
    const restaurant = useRestaurant();
    if (restaurant && restaurant.restaurantInfo) {
      contextLogoUrl = restaurant.restaurantInfo.logoUrl || '';
      contextLogoType = restaurant.restaurantInfo.logoType || (contextLogoUrl ? 'image' : 'vector');
      restaurantNameEn = restaurant.restaurantInfo.name || restaurantNameEn;
      restaurantNameAr = `— ${restaurant.restaurantInfo.nameAr || 'بروستد الصفا'} —`;
    }
  } catch (e) {
    // If used outside provider, safe fallback to defaults
  }

  const effectiveLogoUrl = customLogoUrl !== undefined ? customLogoUrl : contextLogoUrl;
  const effectiveLogoType = customLogoType !== undefined 
    ? customLogoType 
    : (effectiveLogoUrl ? 'image' : contextLogoType);

  const [imageError, setImageError] = useState(false);

  // Enhanced size mapping for clear visibility on Mobile, Tablet & PC
  const dimensions = {
    sm: { icon: 44, textSize: 'text-sm', subSize: 'text-[11px]' },
    md: { icon: 56, textSize: 'text-base', subSize: 'text-xs' },
    lg: { icon: 72, textSize: 'text-lg', subSize: 'text-sm' },
    xl: { icon: 96, textSize: 'text-xl', subSize: 'text-base' },
    '2xl': { icon: 130, textSize: 'text-2xl', subSize: 'text-lg' },
  }[size];

  const isVertical = textPosition === 'bottom';

  // Render SVG Vector Logo
  const renderVectorLogo = () => (
    <svg
      viewBox="0 0 300 300"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Inner clean white canvas for crisp contrast */}
      <circle cx="150" cy="150" r="145" fill="#FFFFFF" />

      {/* 1. CHEF HAT (Top) */}
      <g id="chef-hat">
        <path
          d="M 100 70 C 85 45 110 20 135 30 C 150 15 175 25 175 45 C 190 40 200 60 185 80 L 125 78 C 110 78 100 74 100 70 Z"
          fill="#FFFFFF"
          stroke="#0A0A0A"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Hat Creases */}
        <path d="M 125 35 C 130 50 135 65 135 75" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 155 32 C 158 48 160 62 160 76" stroke="#0A0A0A" strokeWidth="3.5" strokeLinecap="round" />
        {/* Hat Base Brim Band */}
        <path d="M 108 76 Q 145 84 182 78" stroke="#0A0A0A" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* 2. ROOSTER COMB / CREST (Red 3-lobed crest) */}
      <g id="red-comb">
        <path
          d="M 68 70 C 50 55 60 35 75 42 C 85 30 105 38 100 55 C 110 52 118 68 105 78 C 90 82 75 80 68 70 Z"
          fill="#D92626"
        />
        <path
          d="M 68 70 C 50 55 60 35 75 42 C 85 30 105 38 100 55 C 110 52 118 68 105 78 C 90 82 75 80 68 70 Z"
          stroke="#0A0A0A"
          strokeWidth="3.5"
        />
      </g>

      {/* 3. ROOSTER BEAK & WATTLE */}
      <path
        d="M 62 90 L 40 96 L 64 108 Z"
        fill="#FBBF24"
        stroke="#D97706"
        strokeWidth="2"
      />
      <path
        d="M 58 108 C 48 118 52 135 66 130 C 72 124 70 112 58 108 Z"
        fill="#D92626"
        stroke="#0A0A0A"
        strokeWidth="3"
      />

      {/* 4. ROOSTER HEAD & UPPER 'S' OF SAFA (Black) */}
      <path
        d="M 72 75 C 95 68 122 80 122 105 C 122 128 98 138 78 145 C 60 152 52 165 60 182 C 72 205 108 215 150 205 C 182 198 198 178 200 176 C 196 195 172 225 135 235 C 90 248 45 230 35 195 C 24 165 40 135 66 128 C 85 122 96 112 96 100 C 96 85 82 78 70 85 C 64 74 66 70 72 75 Z"
        fill="#0A0A0A"
      />

      <circle cx="82" cy="92" r="7" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="2.5" />
      <circle cx="80" cy="92" r="3.5" fill="#0A0A0A" />

      {/* 5. RED LOWER CIRCLE */}
      <circle
        cx="84"
        cy="150"
        r="24"
        stroke="#D92626"
        strokeWidth="9"
        fill="none"
      />

      {/* 6. CALLIGRAPHIC "Safa" LETTERING */}
      <g id="safa-script">
        <path
          d="M 112 142 C 105 125 120 115 132 125 C 142 135 135 158 122 158 C 114 158 110 150 112 142 Z"
          fill="#0A0A0A"
        />
        <path
          d="M 142 105 C 152 100 162 112 155 128 L 142 170 C 138 182 145 185 150 178 L 158 135 C 162 120 175 120 180 132 C 185 145 178 165 168 165 C 162 165 160 158 162 152"
          stroke="#0A0A0A"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 180 135 C 190 128 200 138 195 152 C 190 165 178 168 172 160"
          stroke="#0A0A0A"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* 7. RED CHILI PEPPER */}
      <g id="chili-pepper">
        <path
          d="M 146 148 C 158 156 154 176 138 185 C 135 178 140 164 146 148 Z"
          fill="#D92626"
        />
        <path
          d="M 148 146 C 152 138 147 134 142 136"
          stroke="#16A34A"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      {/* 8. TAIL FEATHERS */}
      <g id="tail-feathers">
        <path
          d="M 160 128 C 195 90 250 92 265 130 C 235 135 200 148 165 160 Z"
          fill="#FBBF24"
          stroke="#0A0A0A"
          strokeWidth="3"
        />
        <path
          d="M 166 150 C 200 120 255 125 260 172 C 228 170 195 176 168 182 Z"
          fill="#D92626"
          stroke="#0A0A0A"
          strokeWidth="3"
        />
        <path
          d="M 168 174 C 198 152 245 158 252 200 C 222 196 190 196 166 200 Z"
          fill="#0A0A0A"
        />
      </g>

      {/* 9. LOWER BELLY RIBBON */}
      <path
        d="M 75 195 C 110 225 158 215 188 190"
        stroke="#0A0A0A"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
      />
      <path
        id="textPathBelly"
        d="M 85 204 C 115 228 155 220 180 200"
        fill="none"
      />
      <text fontSize="10.5" fontWeight="900" fill="#FFFFFF" letterSpacing="1.2">
        <textPath href="#textPathBelly" startOffset="50%" textAnchor="middle">
          BROAST AL SAFA
        </textPath>
      </text>
    </svg>
  );

  const showCustomImage = effectiveLogoType === 'image' && !!effectiveLogoUrl && !imageError;

  return (
    <div
      className={`inline-flex ${
        isVertical ? 'flex-col items-center text-center' : 'items-center text-left'
      } gap-3 select-none ${className}`}
    >
      {/* High-Resolution Exact Logo Badge Container */}
      <div
        className={`relative shrink-0 flex items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 overflow-hidden ${
          badgeStyle === 'white-circle'
            ? 'bg-white p-1 shadow-xl shadow-black/40 ring-2 ring-amber-400/80 ring-offset-2 ring-offset-zinc-950'
            : badgeStyle === 'glow'
            ? 'bg-gradient-to-br from-white via-zinc-100 to-amber-50 p-1 shadow-2xl shadow-red-600/30 ring-2 ring-red-500'
            : 'p-0.5'
        }`}
        style={{ width: dimensions.icon, height: dimensions.icon }}
      >
        {showCustomImage ? (
          <img
            src={effectiveLogoUrl}
            alt={restaurantNameEn}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-contain rounded-full"
          />
        ) : (
          renderVectorLogo()
        )}
      </div>

      {/* Bilingual Logo Typography */}
      {showText && (
        <div className={`flex flex-col ${isVertical ? 'items-center' : 'items-start'}`}>
          <div className="flex items-center gap-1.5 leading-tight">
            <span className="text-[#D92626] font-black tracking-normal font-['Tajawal'] text-base sm:text-lg lg:text-xl drop-shadow-sm">
              {restaurantNameAr}
            </span>
          </div>
          <span className="text-white font-black text-xs sm:text-sm lg:text-base tracking-widest uppercase font-sans">
            {restaurantNameEn}
          </span>
        </div>
      )}
    </div>
  );
};
