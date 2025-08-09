import PromoBanner from '@/components/promo-banner';
import AppHeader from '@/components/app-header';
import HeroSection from '@/components/hero-section';
import FeaturedProducts from '@/components/featured-products';
import BrandStory from '@/components/brand-story';
import Testimonials from '@/components/testimonials';
import AiBadgeGenerator from '@/components/ai-badge-generator';
import AppFooter from '@/components/app-footer';
import FadeIn from '@/components/fade-in';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <PromoBanner />
      <AppHeader />
      <main className="flex-grow">
        <HeroSection />
        
        <FadeIn>
          <FeaturedProducts />
        </FadeIn>
        
        <FadeIn>
          <BrandStory />
        </FadeIn>
        
        <FadeIn>
          <Testimonials />
        </FadeIn>
        
        <FadeIn>
          <AiBadgeGenerator />
        </FadeIn>
      </main>
      <AppFooter />
    </div>
  );
}
