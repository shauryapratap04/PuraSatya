import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BookOpen, User, Search, ShoppingCart, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function AppHeader() {
  const navLinks = [
    { href: '#shop', label: 'Shop' },
    { href: '#byob', label: 'Build Your Own Box' },
    { href: '#new', label: 'New Launches' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#story', label: 'Our Story' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 mr-4">
          <span className="font-headline text-2xl font-extrabold text-primary">Clean Label Market</span>
        </Link>

        <nav className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground/80">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end flex-1">
            <div className="hidden md:flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <BookOpen className="h-5 w-5" />
                <span className="sr-only">Learn</span>
              </Button>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
                <span className="sr-only">Profile</span>
              </Button>
              <Button variant="ghost" size="icon">
                <Search className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center">0</span>
                <span className="sr-only">Cart</span>
              </Button>
            </div>
    
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <Link href="/" className="flex items-center gap-2 mb-8">
                    <span className="font-headline text-2xl font-extrabold text-primary">Clean Label Market</span>
                  </Link>
                  <nav className="flex flex-col gap-6">
                    {navLinks.map((link) => (
                      <Link key={link.href} href={link.href} className="text-lg font-medium">
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
}
