"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface HeroGifProps {
  src?: string;
  poster?: string;
  alt?: string;
  className?: string;
}

export function HeroGif({
  src = "/images/home/hulm-pos-features.gif",
  poster = "/images/home/hulm-pos-features-poster.webp",
  alt = "Hulm POS cashier terminal with receipt printer and workflow features: Import Data From Excel, Checkout Faster & Easy, Multi Branch Management, Inventory Track Stock, Receipt Printing With QR Code, Customer Management, Payments, and Easily Switch to HulmPOS",
  className = "",
}: HeroGifProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setReduceMotion(true);
      return;
    }

    if (imgRef.current?.complete) {
      setIsLoaded(true);
    }
  }, []);

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center select-none ${className}`}
    >
      {/* 
        Instant LCP poster image:
        Loaded with high priority so Largest Contentful Paint completes immediately (< 500ms).
      */}
      <Image
        src={poster}
        alt={alt}
        width={1254}
        height={1254}
        priority
        fetchPriority="high"
        decoding="async"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 576px, (max-width: 1280px) 50vw, 620px"
        className={`w-full h-full object-contain select-none transition-opacity duration-300 ${
          isLoaded && !reduceMotion ? "opacity-0 pointer-events-none absolute inset-0" : "opacity-100"
        }`}
      />

      {/* 
        Animated Hero GIF:
        Fades in smoothly as soon as it has loaded, replacing the static poster.
      */}
      {!reduceMotion && (
        <Image
          ref={imgRef}
          src={src}
          alt={alt}
          width={1254}
          height={1254}
          unoptimized
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-contain select-none transition-opacity duration-300 ${
            isLoaded ? "opacity-100" : "opacity-0 pointer-events-none absolute inset-0"
          }`}
        />
      )}
    </div>
  );
}
