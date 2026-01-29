import card1 from '@/assets/card1.jpg';
import card2 from '@/assets/card2.png';
import card3 from '@/assets/card3.png';
import card4 from '@/assets/card4.png';

const images = [
  { src: card1, alt: 'Premium Green Cardamom Pods', span: 'col-span-2 row-span-2' },
  { src: card2, alt: 'Handpicked Cardamom Selection', span: 'col-span-1 row-span-1' },
  { src: card3, alt: 'Aromatic Cardamom Close-up', span: 'col-span-1 row-span-1' },
  { src: card4, alt: 'Fresh Cardamom Harvest', span: 'col-span-2 row-span-1' },
];

export default function CardamomShowcase() {
  return (
    <section className="py-24 lg:py-32 bg-cream">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in">
          <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
            The Queen of Spices
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Premium Cardamom
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Each pod is carefully selected for its vibrant green color, intense aroma, 
            and exceptional flavor profile that defines true quality.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <div
              key={index}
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
          <div className="text-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-2xl">🌿</span>
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">100% Natural</h3>
            <p className="text-muted-foreground text-sm">No additives, preservatives, or artificial colors</p>
          </div>
          <div className="text-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-2xl">✋</span>
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Hand-Selected</h3>
            <p className="text-muted-foreground text-sm">Each pod inspected for premium quality</p>
          </div>
          <div className="text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-2xl">🏔️</span>
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Highland Grown</h3>
            <p className="text-muted-foreground text-sm">Sourced from the finest growing regions</p>
          </div>
        </div>
      </div>
    </section>
  );
}
