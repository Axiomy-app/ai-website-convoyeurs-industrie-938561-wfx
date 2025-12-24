'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const DEFAULT_TESTIMONIALS = {
  title: 'Ils Nous Font Confiance',
  subtitle:
    'Découvrez les retours de nos clients industriels qui ont choisi nos solutions de convoyage sur mesure',
  testimonials: [
    {
      id: '1',
      name: 'Pierre Dubois',
      position: 'Directeur Technique',
      company: 'Agroalimentaire Bretagne',
      content:
        "Leur expertise en convoyage nous a permis d'optimiser notre ligne de production. Un travail de qualité, de l'étude à l'installation.",
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      industry: 'Agroalimentaire',
    },
    {
      id: '2',
      name: 'Marie Lefort',
      position: 'Responsable Production',
      company: 'Métallurgie Loire',
      content:
        'Une approche personnalisée remarquable. Ils ont su comprendre nos contraintes spécifiques et livrer une solution parfaitement adaptée.',
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      industry: 'Métallurgie',
    },
    {
      id: '3',
      name: 'Jean-Claude Martin',
      position: 'Chef de Projet',
      company: 'Logistique Express',
      content:
        'Délais respectés, qualité au rendez-vous. Leur accompagnement de A à Z nous a permis de moderniser notre centre de tri efficacement.',
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      industry: 'Logistique',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % config.testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [config.testimonials.length]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="mb-12">
          <Card className="bg-card text-card-foreground border-border max-w-4xl mx-auto">
            <CardContent className="p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <Avatar className="w-20 h-20 lg:w-24 lg:h-24">
                    <AvatarImage
                      src={config.testimonials[currentIndex].avatar}
                      alt={config.testimonials[currentIndex].name}
                      data-editable-src={`testimonials[${currentIndex}].avatar`}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                      {config.testimonials[currentIndex].name
                        .split(' ')
                        .map(n => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                </div>

                <div className="flex-1 text-center lg:text-left">
                  <Quote className="w-8 h-8 text-primary mb-4 mx-auto lg:mx-0" />
                  <blockquote className="text-lg lg:text-xl mb-6 leading-relaxed">
                    <span data-editable={`testimonials[${currentIndex}].content`}>
                      {config.testimonials[currentIndex].content}
                    </span>
                  </blockquote>

                  <div className="flex items-center justify-center lg:justify-start gap-2 mb-3">
                    {renderStars(config.testimonials[currentIndex].rating)}
                  </div>

                  <div>
                    <div className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${currentIndex}].name`}>
                        {config.testimonials[currentIndex].name}
                      </span>
                    </div>
                    <div className="text-muted-foreground">
                      <span data-editable={`testimonials[${currentIndex}].position`}>
                        {config.testimonials[currentIndex].position}
                      </span>
                      {' • '}
                      <span data-editable={`testimonials[${currentIndex}].company`}>
                        {config.testimonials[currentIndex].company}
                      </span>
                    </div>
                    <div className="text-sm text-primary mt-1">
                      <span data-editable={`testimonials[${currentIndex}].industry`}>
                        {config.testimonials[currentIndex].industry}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Testimonial Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className={`bg-card text-card-foreground border-border transition-all duration-300 cursor-pointer hover:shadow-lg ${
                idx === currentIndex ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setCurrentIndex(idx)}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                      {testimonial.name
                        .split(' ')
                        .map(n => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].company`}>
                        {testimonial.company}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {renderStars(testimonial.rating)}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  <span data-editable={`testimonials[${idx}].content`}>{testimonial.content}</span>
                </p>

                <div className="mt-3 text-xs text-primary">
                  <span data-editable={`testimonials[${idx}].industry`}>
                    {testimonial.industry}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {config.testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'bg-primary' : 'bg-muted hover:bg-muted-foreground'
              }`}
              aria-label={`Voir le témoignage ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
