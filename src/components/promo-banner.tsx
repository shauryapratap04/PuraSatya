"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const promos = [
  "15% off over ₹5000 – Use code CLEANLABEL",
  "Get 10% off with code YUMMIEST",
  "Free shipping on all orders this week!",
];

export default function PromoBanner() {
  const [index, setIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % promos.length);
        setIsFading(false);
      }, 500);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-primary text-primary-foreground text-center py-2.5 px-4 text-sm font-medium">
      <span className={cn('transition-opacity duration-500', isFading ? 'opacity-0' : 'opacity-100')}>
        {promos[index]}
      </span>
    </div>
  );
}
