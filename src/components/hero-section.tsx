"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const ParallaxImage = ({ src, alt, className, speed = 1, aiHint, width = 200, height = 200 }: { src: string; alt: string; className: string; speed?: number, aiHint?: string, width?: number, height?: number }) => {
  const [offsetY, setOffsetY] = useState(0);

  const handleScroll = () => {
    const scrollPosition = window.pageYOffset;
    setOffsetY(scrollPosition * speed * 0.1);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={className} style={{ transform: `translateY(${offsetY}px)` }}>
      <Image src={src} alt={alt} width={width} height={height} className="object-contain w-full h-auto" data-ai-hint={aiHint}/>
    </div>
  );
};


export default function HeroSection() {
  return (
    <section className="relative w-full py-24 md:py-32 lg:py-40 overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 text-center relative z-10">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-primary">
          We’re re-building the world’s trust in food.
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-foreground/80 font-code text-lg md:text-xl">
          We’re India’s first 100% clean-label food brand.
        </p>
        <Button variant="outline" size="lg" className="mt-8 group border-primary text-primary hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground">
          Short story looong of why we exist
          <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
      
      <div className="absolute inset-0 z-0 opacity-30 dark:opacity-20">
        <ParallaxImage src="https://placehold.co/400x400.png" alt="Product" className="absolute top-[10%] left-[5%] w-32 md:w-48 animate-float" speed={-1.5} aiHint="chocolate bar" width={400} height={400}/>
        <ParallaxImage src="https://placehold.co/200x200.png" alt="Almond" className="absolute top-[20%] right-[10%] w-20 md:w-24 animate-float" style={{animationDelay: '1s'}} speed={1.2} aiHint="almond nut" width={200} height={200}/>
        <ParallaxImage src="https://placehold.co/150x150.png" alt="Cocoa bean" className="absolute bottom-[15%] left-[15%] w-16 md:w-20 animate-float" style={{animationDelay: '2s'}} speed={0.8} aiHint="cocoa bean" width={150} height={150}/>
        <ParallaxImage src="https://placehold.co/250x250.png" alt="Hazelnut" className="absolute bottom-[10%] right-[20%] w-24 md:w-32 animate-float" style={{animationDelay: '3s'}} speed={-1} aiHint="hazelnut" width={250} height={250}/>

        <div className="absolute top-[35%] right-[5%] z-10 p-2 transform -rotate-6 font-handwriting">
          <p className="text-2xl text-red-500 line-through decoration-2">zero sugar</p>
          <p className="text-3xl font-bold text-primary">no added sugar</p>
        </div>
      </div>
    </section>
  );
}
