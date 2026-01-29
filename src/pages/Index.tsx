import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CardamomShowcase from '@/components/CardamomShowcase';
import ProductsSection from '@/components/ProductsSection';
import ValueProposition from '@/components/ValueProposition';
import StorySection from '@/components/StorySection';
import FutureVision from '@/components/FutureVision';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <CardamomShowcase />
          <ProductsSection />
          <ValueProposition />
          <StorySection />
          <FutureVision />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
