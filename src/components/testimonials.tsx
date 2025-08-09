'use client'

import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya S.',
    avatar: 'PS',
    image: 'https://placehold.co/100x100.png',
    aiHint: 'woman portrait',
    rating: 5,
    feedback: "Finally, a brand I can trust! The peanut butter is to die for. My kids love it too.",
  },
  {
    name: 'Rohan M.',
    avatar: 'RM',
    image: 'https://placehold.co/100x100.png',
    aiHint: 'man portrait',
    rating: 5,
    feedback: "The protein bars are my go-to snack. They taste amazing and have such clean ingredients.",
  },
  {
    name: 'Anjali K.',
    avatar: 'AK',
    image: 'https://placehold.co/100x100.png',
    aiHint: 'person smiling',
    rating: 4,
    feedback: "I love the concept and the products. A bit pricey, but you get what you pay for. Quality is top-notch.",
  },
];

const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
        <Star key={i} className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
    ))
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-secondary">
      <div className="container max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-headline font-extrabold text-center text-primary mb-12">Don't Just Take Our Word For It</h2>
        <Carousel opts={{ loop: true }} className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="bg-background">
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                      <Avatar className="w-20 h-20 mb-4">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.aiHint}/>
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <p className="font-code text-lg text-foreground/80 mb-4">"{testimonial.feedback}"</p>
                      <div className="flex items-center gap-1 mb-2">
                          {renderStars(testimonial.rating)}
                      </div>
                      <p className="font-headline font-bold text-primary">{testimonial.name}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-primary border-primary hover:bg-primary hover:text-primary-foreground" />
          <CarouselNext className="text-primary border-primary hover:bg-primary hover:text-primary-foreground" />
        </Carousel>
      </div>
    </section>
  );
}
