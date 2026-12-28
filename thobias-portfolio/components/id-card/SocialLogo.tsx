"use client";

import Image, { type StaticImageData } from "next/image";

interface SocialLogoProps {
  href: string;
  src: string | StaticImageData;
  alt: string;
  label: string;
  className?: string;
  isUnclipped: boolean;
  delayIndex?: number;
}

export default function SocialLogo({
  href,
  src,
  alt,
  label,
  className = "",
  isUnclipped,
  delayIndex = 0,
}: SocialLogoProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={(e) => e.stopPropagation()}
      className={`group absolute z-20 w-[7%] h-[7%] cursor-pointer transition-transform duration-200 hover:scale-110 ${className} overflow-hidden rounded-sm`}
    >
      <Image src={src} alt={alt} fill className="object-contain" />

      {/* Pure-CSS GPU shine sweep (runs only while unclipped, staggered down the 4 icons) */}
      {isUnclipped && (
        <span
          aria-hidden="true"
          className="social-shine pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.85) 50%, transparent 70%)",
            animationDelay: `${delayIndex * 0.25}s`,
          }}
        />
      )}
    </a>
  );
}
