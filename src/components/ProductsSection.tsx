"use client";

import ProductCard from './ProductCard';
import cardamomImage from '@/assets/cardamom-product.jpg';
import cinnamonImage from '@/assets/cinnamon-product.jpg';
import clovesImage from '@/assets/cloves-product.jpg';
import pepperImage from '@/assets/pepper-product.jpg';

const products = [
  {
    name: 'Green Cardamom',
    description: 'Aromatic, bold, and naturally sourced premium cardamom. The queen of spices for your culinary creations.',
    image: cardamomImage,
    isAvailable: true,
  },
  {
    name: 'Black Pepper',
    description: 'Bold, pungent peppercorns that bring heat and depth to any dish.',
    image: pepperImage,
    isAvailable: true,
  },
  {
    name: 'Ceylon Cinnamon',
    description: 'True cinnamon with delicate, sweet notes. Perfect for both sweet and savory dishes.',
    image: cinnamonImage,
    isAvailable: false,
  },
  {
    name: 'Whole Cloves',
    description: 'Intensely aromatic cloves, hand-picked for maximum flavor and fragrance.',
    image: clovesImage,
    isAvailable: false,
  },
];

export default function ProductsSection() {
  return (
    <section id="collection" className="py-24 lg:py-32 bg-gradient-hero">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in">
          <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
            Our Collection
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Premium Spices
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Carefully curated spices that meet our uncompromising standards of purity, 
            aroma, and authentic flavor.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard
              key={product.name}
              {...product}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
