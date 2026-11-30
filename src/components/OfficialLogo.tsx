import React, { useState } from "react";

interface OfficialLogoProps {
  className?: string;
  size?: number;
  customImage?: string;
  altText?: string;
  fallbackInitial?: string;
}

export const OfficialLogo: React.FC<OfficialLogoProps> = ({
  size = 32,
  customImage,
  altText = "Shopifydevstudio Logo",
  fallbackInitial = "S",
}) => {
  const [imgError, setImgError] = useState(false);

  // If custom uploaded image exists and hasn't errored
  if (customImage && !imgError && !customImage.includes("cloudinary.com/ddu46zaxl")) {
    return (
      <img
        src={customImage}
        alt={altText}
        width={size}
        height={size}
        onError={() => setImgError(true)}
        className="w-auto object-contain transition-all duration-300 rounded-lg shrink-0"
        style={{ height: `${size}px`, width: `${size}px` }}
      />
    );
  }

  // Official Shopifydevstudio Vector Logo (Warm Gold-Bronze Monogram Emblem)
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      aria-label={altText}
    >
      <defs>
        <linearGradient id="sds-logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e6b17e" />
          <stop offset="100%" stopColor="#f7d7a8" />
        </linearGradient>
        <filter id="sds-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#e6b17e" floodOpacity="0.3" />
        </filter>
      </defs>
      <rect width="64" height="64" rx="14" ry="14" fill="#0a0a0a" stroke="rgba(230,177,126,0.3)" strokeWidth="1.5" />
      <path
        fill="url(#sds-logo-grad)"
        filter="url(#sds-glow)"
        d="M18 44c0-9.5 7.7-18 18-18h2v-6h8v28h-8v-12h-2c-5.5 0-10 4.5-10 10h-8z"
      />
    </svg>
  );
};

export default OfficialLogo;
