"use client";

import { useState } from 'react';
import { Mail, Phone, Send, Check, Loader2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const countries = [
  { code: 'US', dialCode: '+1', flag: '🇺🇸', name: 'United States', digits: 10 },
  { code: 'CA', dialCode: '+1', flag: '🇨🇦', name: 'Canada', digits: 10 },
  { code: 'IN', dialCode: '+91', flag: '🇮🇳', name: 'India', digits: 10 },
  { code: 'GB', dialCode: '+44', flag: '🇬🇧', name: 'United Kingdom', digits: 10 },
  { code: 'AU', dialCode: '+61', flag: '🇦🇺', name: 'Australia', digits: 9 },
  { code: 'DE', dialCode: '+49', flag: '🇩🇪', name: 'Germany', digits: 11 },
  { code: 'FR', dialCode: '+33', flag: '🇫🇷', name: 'France', digits: 9 },
  { code: 'AE', dialCode: '+971', flag: '🇦🇪', name: 'UAE', digits: 9 },
  { code: 'SG', dialCode: '+65', flag: '🇸🇬', name: 'Singapore', digits: 8 },
  { code: 'JP', dialCode: '+81', flag: '🇯🇵', name: 'Japan', digits: 10 },
  { code: 'CN', dialCode: '+86', flag: '🇨🇳', name: 'China', digits: 11 },
  { code: 'BR', dialCode: '+55', flag: '🇧🇷', name: 'Brazil', digits: 11 },
  { code: 'MX', dialCode: '+52', flag: '🇲🇽', name: 'Mexico', digits: 10 },
  { code: 'ZA', dialCode: '+27', flag: '🇿🇦', name: 'South Africa', digits: 9 },
  { code: 'NZ', dialCode: '+64', flag: '🇳🇿', name: 'New Zealand', digits: 9 },
];

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email').max(255, 'Email must be less than 255 characters'),
  phone: z.string().trim().min(1, 'Phone number is required').min(7, 'Please enter a valid phone number').max(15, 'Phone number is too long'),
  countryCode: z.string().min(1, 'Country is required'),
  message: z.string().trim().min(1, 'Message is required').max(1000, 'Message must be less than 1000 characters'),
});

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', countryCode: 'US', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; countryCode?: string; message?: string }>({});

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
    
    // Get the full phone number with country dial code
    const selectedCountry = countries.find(c => c.code === formData.countryCode);
    const fullPhoneNumber = `${selectedCountry?.dialCode}${formData.phone}`;
    
    
    try {
      const response = await fetch('https://aozhskzhl0.execute-api.us-east-1.amazonaws.com/prod/elvanta_resource', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: fullPhoneNumber,
          message: formData.message,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      toast({
        title: 'Message sent!',
        description: "We'll be in touch soon.",
      });
      
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', countryCode: 'US', message: '' });
      }, 3000);
      
    } catch (error) {
      console.error('Error sending message:', error);
      setIsSubmitting(false);
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    // For phone, only allow digits with dynamic max length based on country
    if (name === 'phone') {
      const country = countries.find(c => c.code === formData.countryCode);
      const maxDigits = country?.digits || 15;
      const digitsOnly = value.replace(/\D/g, '').slice(0, maxDigits);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCountryChange = (value: string) => {
    setFormData((prev) => ({ ...prev, countryCode: value }));
    if (errors.countryCode) {
      setErrors((prev) => ({ ...prev, countryCode: undefined }));
    }
  };

  const formatPhoneDisplay = (phone: string) => {
    if (phone.length <= 3) return phone;
    if (phone.length <= 6) return `(${phone.slice(0, 3)}) ${phone.slice(3)}`;
    return `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}`;
  };

  const selectedCountry = countries.find(c => c.code === formData.countryCode) || countries[0];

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
              {/* Phone numbers temporarily hidden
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
                    +1 437 662 9568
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
                    href="tel:+14376067327"
                    className="text-foreground font-medium hover:text-primary transition-colors"
                  >
                    +1 437 606 7327
                  </a>
                </div>
              </div>
              */}
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-sm text-muted-foreground">Phone</span>
                  <span className="text-foreground font-medium">Coming soon</span>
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
                <div className="flex gap-2">
                  <Select
                    value={formData.countryCode}
                    onValueChange={handleCountryChange}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="w-[100px] sm:w-[120px] h-12 bg-background border-border focus:border-primary">
                      <SelectValue>
                        <span className="flex items-center gap-1 sm:gap-2">
                          <span className="text-base sm:text-lg">{selectedCountry.flag}</span>
                          <span className="text-xs sm:text-sm">{selectedCountry.dialCode}</span>
                        </span>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          <span className="flex items-center gap-2">
                            <span className="text-lg">{country.flag}</span>
                            <span>{country.name}</span>
                            <span className="text-muted-foreground">{country.dialCode}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formatPhoneDisplay(formData.phone)}
                    onChange={handleChange}
                    placeholder="(123) 456-7890"
                    className="flex-1 h-12 bg-background border-border focus:border-primary"
                    disabled={isSubmitting}
                  />
                </div>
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
