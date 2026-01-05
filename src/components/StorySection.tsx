"use client";

import storyImage from '@/assets/story-farm.jpg';

export default function StorySection() {
  return (
    <section id="story" className="py-24 lg:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={storyImage}
                alt="Spice farm at golden hour"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              {/* Decorative overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/20 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
              Our Journey
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
              Our Story
            </h2>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                Elvanta was born from a passion for authentic spices and a belief that 
                quality begins at the source. In a world of mass-produced ingredients, 
                we saw the need for something different—something pure.
              </p>
              <p>
                Starting with premium cardamom, carefully selected from the finest farms, 
                we've built relationships with growers who share our commitment to 
                sustainability and excellence.
              </p>
              <p>
                Our mission is simple: to bring nature's finest flavors directly to 
                your kitchen, preserving the authentic taste and aroma that makes 
                every dish extraordinary.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-border">
              <div>
                <span className="block font-serif text-3xl font-bold text-primary">100%</span>
                <span className="text-sm text-muted-foreground">Natural</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-bold text-primary">Farm</span>
                <span className="text-sm text-muted-foreground">Direct</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-bold text-primary">Pure</span>
                <span className="text-sm text-muted-foreground">Quality</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
