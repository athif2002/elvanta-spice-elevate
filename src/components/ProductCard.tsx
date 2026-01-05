"use client";

import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  name: string;
  description: string;
  image: string;
  isAvailable: boolean;
  delay?: number;
}

export default function ProductCard({
  name,
  description,
  image,
  isAvailable,
  delay = 0,
}: ProductCardProps) {
  return (
    <div 
      className="group relative animate-fade-in-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500 hover:-translate-y-2">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-cream-dark">
          <img
            src={image}
            alt={name}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
              !isAvailable ? 'grayscale opacity-70' : ''
            }`}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Badge */}
        <div className="absolute top-4 right-4">
          {isAvailable ? (
            <Badge className="bg-primary text-primary-foreground border-0 shadow-soft">
              Available Now
            </Badge>
          ) : (
            <Badge variant="secondary" className="bg-muted text-muted-foreground border-0 shadow-soft">
              Coming Soon
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {name}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
