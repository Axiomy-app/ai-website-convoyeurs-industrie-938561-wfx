'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Users, Clock, Award } from 'lucide-react';
import { useState, useEffect } from 'react';

const DEFAULT_STATS = {
  title: 'Notre Expertise en Chiffres',
  subtitle: "Des années d'expérience au service de l'industrie",
  stats: [
    {
      id: '1',
      value: '500+',
      label: 'Convoyeurs Fabriqués',
      description: 'Systèmes de convoyage livrés et installés',
      icon: 'TrendingUp',
    },
    {
      id: '2',
      value: '15',
      label: "Années d'Expérience",
      description: "Au service de l'industrie française",
      icon: 'Clock',
    },
    {
      id: '3',
      value: '200+',
      label: 'Clients Satisfaits',
      description: 'Entreprises qui nous font confiance',
      icon: 'Users',
    },
    {
      id: '4',
      value: '98%',
      label: 'Taux de Satisfaction',
      description: 'Clients recommandant nos services',
      icon: 'Award',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };
  const [isVisible, setIsVisible] = useState(false);
  const [animatedValues, setAnimatedValues] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate numbers
          config.stats.forEach((stat, index) => {
            setTimeout(() => {
              setAnimatedValues(prev => {
                const newValues = [...prev];
                newValues[index] = stat.value;
                return newValues;
              });
            }, index * 200);
          });
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('stats');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [config.stats]);

  const getIcon = (iconName: string) => {
    const iconProps = { className: 'h-8 w-8 text-primary' };
    switch (iconName) {
      case 'TrendingUp':
        return <TrendingUp {...iconProps} />;
      case 'Clock':
        return <Clock {...iconProps} />;
      case 'Users':
        return <Users {...iconProps} />;
      case 'Award':
        return <Award {...iconProps} />;
      default:
        return <TrendingUp {...iconProps} />;
    }
  };

  return (
    <section id="stats" className="bg-muted/30 text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {config.stats.map((stat, index) => (
            <Card
              key={stat.id}
              className={`bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-500 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{getIcon(stat.icon)}</div>

                <div className="mb-2">
                  <span
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary block"
                    data-editable={`stats[${index}].value`}
                  >
                    {animatedValues[index] || '0'}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold mb-2">
                  <span data-editable={`stats[${index}].label`}>{stat.label}</span>
                </h3>

                <p className="text-sm text-muted-foreground">
                  <span data-editable={`stats[${index}].description`}>{stat.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 lg:mt-16 text-center">
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 max-w-4xl mx-auto">
            <p className="text-lg text-foreground">
              <span className="font-semibold text-primary">Expertise reconnue</span> dans la
              conception et fabrication de convoyeurs industriels sur mesure pour tous secteurs
              d'activité.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
