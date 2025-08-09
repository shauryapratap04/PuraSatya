import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const products = [
  {
    name: 'Dark Chocolate Peanut Butter',
    description: 'Rich, dark, and delicious. Made with only peanuts and cocoa.',
    price: '₹350',
    image: 'https://placehold.co/400x400.png',
    aiHint: 'peanut butter jar'
  },
  {
    name: 'Almond Butter - Unsweetened',
    description: 'Pure almond goodness. Nothing else.',
    price: '₹450',
    image: 'https://placehold.co/400x400.png',
    aiHint: 'almond butter jar'
  },
  {
    name: 'Protein Chocolate Bar',
    description: 'The perfect post-workout snack. 20g of protein.',
    price: '₹150',
    image: 'https://placehold.co/400x400.png',
    aiHint: 'protein bar'
  },
];

export default function FeaturedProducts() {
  return (
    <section id="shop" className="py-24 bg-secondary">
      <div className="container max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-headline font-extrabold text-center text-primary mb-12">Taste The Truth</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.name} className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-primary/20 bg-background">
              <CardHeader className="p-0">
                <Image src={product.image} alt={product.name} width={400} height={400} className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={product.aiHint}/>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="font-headline text-xl text-primary">{product.name}</CardTitle>
                <p className="mt-2 text-sm text-foreground/70 font-code">{product.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between items-center px-6 pb-6">
                <p className="text-lg font-bold text-primary font-headline">{product.price}</p>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Add to Cart</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
