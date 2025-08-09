import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const socialLinks = [
  { name: 'Instagram', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg> },
  { name: 'Facebook', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
  { name: 'YouTube', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10C2.5 4.24 4.24 2.5 7 2.5h10c2.76 0 4.5 1.74 4.5 4.5v10c0 2.76-1.74 4.5-4.5 4.5H7c-2.76 0-4.5-1.74-4.5-4.5z"/><path d="m10 15 5-3-5-3z"/></svg> },
];

export default function AppFooter() {
  return (
    <footer className="bg-secondary border-t border-primary/10">
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-headline text-lg font-bold text-primary mb-4">Stay in the loop</h3>
            <p className="text-foreground/70 mb-4 font-code">Get the latest on new launches, recipes, and more.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Your email" className="bg-background" />
              <Button type="submit" className="bg-primary hover:bg-primary/90">Join Now</Button>
            </form>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold text-primary mb-4">Shop</h3>
            <ul className="space-y-2 font-code">
              <li><Link href="#" className="text-foreground/70 hover:text-primary">All Products</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-primary">Nut Butters</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-primary">Protein Bars</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-primary">New Launches</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold text-primary mb-4">About</h3>
            <ul className="space-y-2 font-code">
              <li><Link href="#" className="text-foreground/70 hover:text-primary">Our Story</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-primary">FAQs</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-foreground/60 font-code">&copy; {new Date().getFullYear()} Clean Label Market. All Rights Reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {socialLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-foreground/60 hover:text-primary" aria-label={link.name}>{link.icon}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
