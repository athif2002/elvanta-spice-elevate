"use client";

import { Leaf, Globe, Hand, Package } from 'lucide-react';

const values = [
  {
    icon: Leaf,
    title: '100% Natural & Pure',
    description: 'No additives, no preservatives. Just pure, authentic spices.',
  },
  {
    icon: Globe,
    title: 'Ethically Sourced',
    description: 'Direct partnerships with farmers who share our values.',
  },
  {
    icon: Hand,
    title: 'Hand-Selected Quality',
    description: 'Every batch is carefully inspected for premium grade.',
  },
  {
    icon: Package,
    title: 'Freshly Packed',
    description: 'Sealed for freshness to preserve aroma and flavor.',
  },
];

export default function ValueProposition() {
  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in">
          <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
            Why Choose Elvanta
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Our Promise to You
          </h2>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 group-hover:scale-110 group-hover:shadow-card">
                <value.icon size={28} strokeWidth={1.5} />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
