"use client";

import { Sparkles } from 'lucide-react';

export default function FutureVision() {
  return (
    <section className="py-20 lg:py-28 bg-primary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto animate-fade-in">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-foreground/20 text-primary-foreground mb-8 animate-scale-in">
            <Sparkles size={28} />
          </div>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            More Flavors Coming Soon
          </h2>
          
          <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-10">
            We're expanding our range to include carefully curated spices that meet the 
            same uncompromising standards of purity and aroma. From cinnamon to cloves, 
            black pepper to saffron—nature's finest are on their way.
          </p>

          {/* Coming Soon Pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {['Cinnamon', 'Cloves', 'Black Pepper', 'Turmeric', 'Saffron'].map((spice, index) => (
              <span
                key={spice}
                className="inline-block bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 rounded-full px-5 py-2 text-sm font-medium backdrop-blur-sm animate-scale-in"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                {spice}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
