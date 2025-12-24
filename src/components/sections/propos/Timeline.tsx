'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Calendar, TrendingUp } from 'lucide-react';

const DEFAULT_TIMELINE = {
  title: 'Nos Étapes Clés',
  subtitle: "15 ans d'évolution et de croissance",
  events: [
    {
      year: '2009',
      title: "Création de l'entreprise",
      description:
        'Lancement de notre activité de fabrication de convoyeurs industriels avec une équipe de 3 personnes.',
      type: 'milestone',
    },
    {
      year: '2012',
      title: 'Premier grand contrat',
      description:
        "Signature d'un contrat majeur avec une entreprise agroalimentaire pour 15 convoyeurs sur mesure.",
      type: 'achievement',
    },
    {
      year: '2015',
      title: "Expansion de l'atelier",
      description:
        'Agrandissement de nos installations pour répondre à la demande croissante de nos clients industriels.',
      type: 'growth',
    },
    {
      year: '2018',
      title: 'Certification qualité',
      description:
        'Obtention de la certification ISO 9001 pour garantir la qualité de nos processus de fabrication.',
      type: 'milestone',
    },
    {
      year: '2020',
      title: 'Innovation technologique',
      description:
        "Intégration de nouvelles technologies de conception 3D et d'automatisation dans notre processus.",
      type: 'achievement',
    },
    {
      year: '2022',
      title: '100ème convoyeur livré',
      description:
        'Franchissement du cap des 100 convoyeurs fabriqués et installés chez nos clients.',
      type: 'milestone',
    },
    {
      year: '2024',
      title: 'Développement durable',
      description:
        'Lancement de notre gamme de convoyeurs éco-responsables avec des matériaux recyclés.',
      type: 'growth',
    },
  ],
} as const;

type TimelineProps = Partial<typeof DEFAULT_TIMELINE>;

export default function Timeline(props: TimelineProps) {
  const config = { ...DEFAULT_TIMELINE, ...props };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'milestone':
        return <CheckCircle className="h-5 w-5" />;
      case 'achievement':
        return <Calendar className="h-5 w-5" />;
      case 'growth':
        return <TrendingUp className="h-5 w-5" />;
      default:
        return <CheckCircle className="h-5 w-5" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'milestone':
        return 'bg-primary text-primary-foreground';
      case 'achievement':
        return 'bg-secondary text-secondary-foreground';
      case 'growth':
        return 'bg-accent text-accent-foreground';
      default:
        return 'bg-primary text-primary-foreground';
    }
  };

  return (
    <section id="timeline" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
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

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-border sm:transform sm:-translate-x-0.5" />

          {/* Timeline events */}
          <div className="space-y-8 sm:space-y-12">
            {config.events.map((event, idx) => (
              <div
                key={idx}
                className={`relative flex items-start sm:items-center ${
                  idx % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 sm:left-1/2 w-3 h-3 bg-primary rounded-full border-4 border-background sm:transform sm:-translate-x-1/2 z-10" />

                {/* Content */}
                <div className={`ml-12 sm:ml-0 sm:w-1/2 ${idx % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8'}`}>
                  <Card className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      {/* Year badge */}
                      <div className="flex items-center gap-3 mb-4">
                        <Badge className={getEventColor(event.type)}>
                          <span className="flex items-center gap-2">
                            {getEventIcon(event.type)}
                            <span data-editable={`events[${idx}].year`}>{event.year}</span>
                          </span>
                        </Badge>
                      </div>

                      {/* Event title */}
                      <h3 className="text-xl sm:text-2xl font-semibold mb-3">
                        <span data-editable={`events[${idx}].title`}>{event.title}</span>
                      </h3>

                      {/* Event description */}
                      <p className="text-muted-foreground leading-relaxed">
                        <span data-editable={`events[${idx}].description`}>
                          {event.description}
                        </span>
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Year display for larger screens */}
                <div
                  className={`hidden sm:block sm:w-1/2 ${idx % 2 === 0 ? 'sm:pl-8' : 'sm:pr-8'}`}
                >
                  <div className={`text-right ${idx % 2 === 0 ? 'sm:text-left' : 'sm:text-right'}`}>
                    <div className="text-4xl lg:text-5xl font-bold text-primary opacity-20">
                      <span data-editable={`events[${idx}].year`}>{event.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 lg:mt-16">
          <div className="bg-muted text-muted-foreground rounded-lg p-6 sm:p-8 max-w-2xl mx-auto">
            <p className="text-lg font-medium">
              Une histoire de croissance continue au service de l'industrie française
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
