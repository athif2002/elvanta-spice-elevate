import { useState, useCallback, useEffect } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from '@/components/ui/carousel';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import card1 from '@/assets/card1.jpg';
import card2 from '@/assets/card2.png';
import card3 from '@/assets/card3.png';
import card4 from '@/assets/card4.png';
import p1 from '@/assets/p1.png';
import p2 from '@/assets/p2.png';
import p3 from '@/assets/p3.png';
import p4 from '@/assets/p4.png';
import p5 from '@/assets/p5.png';

interface SpiceCollection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  images: { src: string; alt: string }[];
  features: { icon: string; title: string; description: string }[];
}

const spiceCollections: SpiceCollection[] = [
  {
    id: 'cardamom',
    title: 'Our Premium Cardamom',
    subtitle: 'The Queen of Spices',
    description: 'Each pod is carefully selected for its vibrant green color, intense aroma, and exceptional flavor profile that defines true quality.',
    images: [
      { src: card4, alt: 'Fresh Cardamom Harvest' },
      { src: card2, alt: 'Handpicked Cardamom Selection' },
      { src: card1, alt: 'Premium Green Cardamom Pods' },
      { src: card3, alt: 'Aromatic Cardamom Close-up' },
    ],
    features: [
      { icon: '🌿', title: '100% Natural', description: 'No additives, preservatives, or artificial colors' },
      { icon: '✋', title: 'Hand-Selected', description: 'Each pod inspected for premium quality' },
      { icon: '🏔️', title: 'Highland Grown', description: 'Sourced from the finest growing regions' },
    ],
  },
  {
    id: 'blackPepper',
    title: 'Premium Black Pepper',
    subtitle: 'The King of Spices',
    description: 'Bold, pungent peppercorns with an unmistakable aroma. Sourced from the finest pepper vines for maximum flavor.',
    images: [
      { src: p1, alt: 'Premium Black Peppercorns' },
      { src: p2, alt: 'Fresh Pepper Harvest' },
      { src: p3, alt: 'Single Origin Pepper' },
      { src: p4, alt: 'Aromatic Pepper Close-up' },
      { src: p5, alt: 'Black Pepper Selection' },
    ],
    features: [
      { icon: '🔥', title: 'Bold Flavor', description: 'Intense heat with complex flavor notes' },
      { icon: '🌱', title: 'Single Origin', description: 'Traceable to specific growing regions' },
      { icon: '✨', title: 'Freshly Dried', description: 'Processed to preserve maximum potency' },
    ],
  },
];

export default function SpiceShowcase() {
  const [activeSpice, setActiveSpice] = useState(spiceCollections[0].id);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const currentCollection = spiceCollections.find((s) => s.id === activeSpice) || spiceCollections[0];

  const onSelect = useCallback(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    setCount(api.scrollSnapList().length);
  }, [api]);

  useEffect(() => {
    if (!api) return;
    onSelect();
    api.on('select', onSelect);
    api.on('reInit', onSelect);
    return () => {
      api.off('select', onSelect);
      api.off('reInit', onSelect);
    };
  }, [api, onSelect]);

  // Reset carousel when switching spices
  useEffect(() => {
    if (api) {
      api.scrollTo(0);
    }
  }, [activeSpice, api]);

  // Autoplay functionality
  useEffect(() => {
    if (!api) return;
    
    const autoplayInterval = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(autoplayInterval);
  }, [api]);

  return (
    <section id="products" className="py-24 lg:py-32 bg-cream">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Tab Buttons */}
        <div className="flex justify-center gap-2 mb-12">
          {spiceCollections.map((spice) => (
            <button
              key={spice.id}
              onClick={() => setActiveSpice(spice.id)}
              className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
                activeSpice === spice.id
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {spice.id === 'cardamom' ? 'Cardamom' : 'Black Pepper'}
            </button>
          ))}
        </div>

        {/* Split-screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto items-center">
          {/* Left Column - Product Details */}
          <div className="order-2 lg:order-1 animate-fade-in" key={currentCollection.id}>
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
              {currentCollection.subtitle}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              {currentCollection.title}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              {currentCollection.description}
            </p>

            {/* Features List */}
            <div className="space-y-4">
              {currentCollection.features.map((feature, index) => (
                <div
                  key={`${currentCollection.id}-feature-${index}`}
                  className="flex items-start gap-4 animate-fade-in"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">{feature.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image Slideshow */}
          <div className="order-1 lg:order-2" key={`carousel-${currentCollection.id}`}>
            <Carousel
              setApi={setApi}
              className="w-full"
              opts={{
                loop: true,
              }}
            >
              <CarouselContent>
                {currentCollection.images.map((image, index) => (
                  <CarouselItem key={`${currentCollection.id}-slide-${index}`}>
                    <div className="overflow-hidden rounded-2xl shadow-card">
                      <AspectRatio ratio={4 / 3}>
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </AspectRatio>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              
              {/* Navigation Arrows - Hidden on mobile, dots are used instead */}
              <CarouselPrevious className="hidden sm:flex left-4 bg-background/80 backdrop-blur-sm border-0 shadow-lg hover:bg-background" />
              <CarouselNext className="hidden sm:flex right-4 bg-background/80 backdrop-blur-sm border-0 shadow-lg hover:bg-background" />
            </Carousel>

            {/* Dot Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {currentCollection.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === current
                      ? 'bg-primary w-8'
                      : 'bg-primary/30 hover:bg-primary/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
