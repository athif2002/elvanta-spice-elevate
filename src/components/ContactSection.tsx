"use client";

import { useState } from 'react';
import { Mail, Phone, Send, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

// US/Canada phone validation: accepts formats like (123) 456-7890, 123-456-7890, 1234567890, +1 123 456 7890
const phoneRegex = /^(\+1\s?)?(\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}$/;

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email').max(255, 'Email must be less than 255 characters'),
  phone: z.string().trim().min(1, 'Phone number is required').regex(phoneRegex, 'Please enter a valid US/Canada phone number'),
  message: z.string().trim().min(1, 'Message is required').max(1000, 'Message must be less than 1000 characters'),
});

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; message?: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as keyof typeof errors] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: 'Message sent!',
      description: "We'll get back to you soon.",
    });
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Content */}
          <div className="animate-fade-in">
            <span className="inline-block text-primary font-medium text-sm tracking-wider uppercase mb-4">
              Get in Touch
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Contact Us
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Have questions about our spices or interested in wholesale? 
              We'd love to hear from you. Drop us a message and we'll 
              get back to you promptly.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-sm text-muted-foreground">Email us at</span>
                  <a
                    href="mailto:contact@elvantaspices.com"
                    className="text-foreground font-medium hover:text-primary transition-colors"
                  >
                    contact@elvantaspices.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-sm text-muted-foreground">Call us at</span>
                  <a
                    href="tel:+16475692444"
                    className="text-foreground font-medium hover:text-primary transition-colors"
                  >
                    +1 647 569 2444
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-sm text-muted-foreground">Call us at</span>
                  <a
                    href="tel:+14376629568"
                    className="text-foreground font-medium hover:text-primary transition-colors"
                  >
                    +1 437-662-9568
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Your Name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="h-12 bg-background border-border focus:border-primary"
                  disabled={isSubmitting}
                />
                {errors.name && <span className="text-destructive text-sm mt-1 block">{errors.name}</span>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="h-12 bg-background border-border focus:border-primary"
                  disabled={isSubmitting}
                />
                {errors.email && <span className="text-destructive text-sm mt-1 block">{errors.email}</span>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (123) 456-7890"
                  className="h-12 bg-background border-border focus:border-primary"
                  disabled={isSubmitting}
                />
                {errors.phone && <span className="text-destructive text-sm mt-1 block">{errors.phone}</span>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Your Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  rows={5}
                  className="bg-background border-border focus:border-primary resize-none"
                  disabled={isSubmitting}
                />
                {errors.message && <span className="text-destructive text-sm mt-1 block">{errors.message}</span>}
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isSubmitting || isSubmitted}
              >
                {isSubmitted ? (
                  <>
                    <Check size={18} />
                    Message Sent
                  </>
                ) : isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Get in Touch
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
