import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

export default function BrandStory() {
  return (
    <section id="story" className="py-24">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-headline font-extrabold text-primary mb-4">Our Promise Is Simple.</h2>
            <p className="text-lg text-foreground/80 mb-6 font-code">
              We believe food should be simple, clean, and honest. That's why we list every single ingredient on the front of the pack. No jargon, no hidden stuff. What you see is what you get.
            </p>
            <div className="flex flex-wrap gap-4">
              <Badge variant="outline" className="text-lg py-2 px-4 border-accent text-accent bg-transparent">100% Clean Label</Badge>
              <Badge variant="outline" className="text-lg py-2 px-4 border-accent text-accent bg-transparent">No Hidden Ingredients</Badge>
              <Badge variant="outline" className="text-lg py-2 px-4 border-accent text-accent bg-transparent">Made from Whole Foods</Badge>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <Image 
              src="https://placehold.co/600x600.png"
              alt="Brand founders"
              width={600}
              height={600}
              className="rounded-lg shadow-xl"
              data-ai-hint="happy people eating"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
