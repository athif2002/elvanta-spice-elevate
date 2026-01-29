import { useState } from 'react';
import card1 from '@/assets/card1.jpg';
import card2 from '@/assets/card2.png';
import card3 from '@/assets/card3.png';
import card4 from '@/assets/card4.png';

interface SpiceCollection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  images: { src: string; alt: string; span: string }[];
  features: { icon: string; title: string; description: string }[];
}

const spiceCollections: SpiceCollection[] = [
  {
    id: 'cardamom',
    title: 'Our Premium Cardamom',
    subtitle: 'The Queen of Spices',
    description: 'Each pod is carefully selected for its vibrant green color, intense aroma, and exceptional flavor profile that defines true quality.',
    images: [
      { src: card1, alt: 'Premium Green Cardamom Pods', span: 'col-span-2 row-span-2' },
      { src: card2, alt: 'Handpicked Cardamom Selection', span: 'col-span-1 row-span-1' },
      { src: card3, alt: 'Aromatic Cardamom Close-up', span: 'col-span-1 row-span-1' },
      { src: card4, alt: 'Fresh Cardamom Harvest', span: 'col-span-2 row-span-1' },
    ],
    features: [
      { icon: '🌿', title: '100% Natural', description: 'No additives, preservatives, or artificial colors' },
      { icon: '✋', title: 'Hand-Selected', description: 'Each pod inspected for premium quality' },
      { icon: '🏔️', title: 'Highland Grown', description: 'Sourced from the finest growing regions' },
    ],
  },
  // Black Pepper collection - placeholder until images are uploaded
  {
    id: 'blackPepper',
    title: 'Premium Black Pepper',
    subtitle: 'The King of Spices',
    description: 'Bold, pungent peppercorns with an unmistakable aroma. Sourced from the finest pepper vines for maximum flavor.',
    images: [
      { src: card1, alt: 'Premium Black Peppercorns', span: 'col-span-2 row-span-2' },
      { src: card2, alt: 'Fresh Pepper Harvest', span: 'col-span-1 row-span-1' },
      { src: card3, alt: 'Aromatic Pepper Close-up', span: 'col-span-1 row-span-1' },
      { src: card4, alt: 'Single Origin Pepper', span: 'col-span-2 row-span-1' },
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
  const currentCollection = spiceCollections.find((s) => s.id === activeSpice) || spiceCollections[0];

  return (
    <section className="py-24 lg:py-32 bg-cream">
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

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in" key={currentCollection.id}>
          <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
            {currentCollection.subtitle}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            {currentCollection.title}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {currentCollection.description}
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto" key={`grid-${currentCollection.id}`}>
          {currentCollection.images.map((image, index) => (
            <div
              key={`${currentCollection.id}-${index}`}
              className={`${image.span} group relative overflow-hidden rounded-2xl shadow-card hover:shadow-elevated transition-all duration-500 animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Caption on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-white text-sm font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Feature highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {currentCollection.features.map((feature, index) => (
            <div
              key={`${currentCollection.id}-feature-${index}`}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl">{feature.icon}</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
