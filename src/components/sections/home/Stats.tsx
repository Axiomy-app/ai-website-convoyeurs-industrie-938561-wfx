'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Users, Clock, Award } from 'lucide-react';

const DEFAULT_STATS = {
  title: 'Notre Expertise en Chiffres',
  subtitle: "Des années d'expérience au service de l'industrie",
  stats: [
    {
      id: '1',
      value: '500+',
      label: 'Convoyeurs Fabriqués',
      description: 'Solutions sur mesure livrées',
      icon: 'TrendingUp',
    },
    {
      id: '2',
      value: '15+',
      label: "Années d'Expérience",
      description: 'Dans la conception industrielle',
      icon: 'Clock',
    },
    {
      id: '3',
      value: '200+',
      label: 'Clients Satisfaits',
      description: 'Toutes industries confondues',
      icon: 'Users',
    },
    {
      id: '4',
      value: '98%',
      label: 'Taux de Satisfaction',
      description: 'Qualité reconnue par nos clients',
      icon: 'Award',
    },
  ],
} as const;

type StatsProps = Partial<typeof DEFAULT_STATS>;

export default function Stats(props: StatsProps) {
  const config = { ...DEFAULT_STATS, ...props };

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
    <section id="stats" className="bg-background text-foreground py-16 lg:py-24">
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
          {config.stats.map((stat, idx) => (
            <Card
              key={stat.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">{getIcon(stat.icon)}</div>

                <div className="mb-2">
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-1">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </h3>
                </div>

                <p className="text-sm text-muted-foreground">
                  <span data-editable={`stats[${idx}].description`}>{stat.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 lg:mt-16 text-center">
          <div className="bg-muted text-muted-foreground rounded-lg p-6 sm:p-8 max-w-4xl mx-auto">
            <p className="text-base sm:text-lg font-medium">
              De l'étude de vos besoins à la fabrication finale, nous vous accompagnons dans tous
              vos projets de convoyage industriel avec expertise et professionnalisme.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
