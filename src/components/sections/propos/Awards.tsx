'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Shield, Star, Trophy, Users, CheckCircle } from 'lucide-react';

const DEFAULT_AWARDS = {
  title: 'Reconnaissances et Certifications',
  subtitle: 'Notre expertise reconnue par nos pairs et organismes officiels',
  awards: [
    {
      id: '1',
      title: 'Certification ISO 9001:2015',
      description:
        'Système de management de la qualité certifié pour la conception et fabrication de convoyeurs industriels',
      year: '2023',
      issuer: 'Bureau Veritas',
      type: 'certification',
    },
    {
      id: '2',
      title: 'Prix Innovation Industrie 4.0',
      description:
        "Récompense pour nos solutions de convoyage intelligentes intégrant l'IoT et l'automatisation",
      year: '2022',
      issuer: 'Fédération des Industries Mécaniques',
      type: 'award',
    },
    {
      id: '3',
      title: 'Label Entreprise du Patrimoine Vivant',
      description:
        "Reconnaissance de notre savoir-faire d'excellence en fabrication de convoyeurs sur mesure",
      year: '2021',
      issuer: "Ministère de l'Économie",
      type: 'label',
    },
  ],
  partnerships: [
    {
      id: '1',
      name: 'Schneider Electric',
      description: "Partenaire technologique pour l'automatisation et le contrôle",
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop',
    },
    {
      id: '2',
      name: 'Siemens Industry',
      description: "Solutions d'entraînement et de motorisation industrielle",
      logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=100&fit=crop',
    },
  ],
} as const;

type AwardsProps = Partial<typeof DEFAULT_AWARDS>;

export default function Awards(props: AwardsProps) {
  const config = { ...DEFAULT_AWARDS, ...props };

  const getAwardIcon = (type: string) => {
    switch (type) {
      case 'certification':
        return Shield;
      case 'award':
        return Trophy;
      case 'label':
        return Star;
      default:
        return Award;
    }
  };

  const getAwardColor = (type: string) => {
    switch (type) {
      case 'certification':
        return 'bg-primary text-primary-foreground';
      case 'award':
        return 'bg-accent text-accent-foreground';
      case 'label':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="awards" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Awards Grid */}
        <div className="mb-20">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {config.awards.map((award, idx) => {
              const IconComponent = getAwardIcon(award.type);
              const colorClass = getAwardColor(award.type);

              return (
                <Card
                  key={award.id}
                  className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`p-3 rounded-lg ${colorClass}`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <Badge variant="outline" className="mb-2">
                          <span data-editable={`awards[${idx}].year`}>{award.year}</span>
                        </Badge>
                        <h3 className="text-xl font-semibold mb-2">
                          <span data-editable={`awards[${idx}].title`}>{award.title}</span>
                        </h3>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      <span data-editable={`awards[${idx}].description`}>{award.description}</span>
                    </p>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span data-editable={`awards[${idx}].issuer`}>{award.issuer}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Partnerships Section */}
        <div className="border-t border-border pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center justify-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              Partenaires Technologiques
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Nous collaborons avec les leaders mondiaux pour vous offrir les meilleures solutions
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 max-w-4xl mx-auto">
            {config.partnerships.map((partner, idx) => (
              <Card
                key={partner.id}
                className="bg-card text-card-foreground border-border hover:shadow-md transition-shadow duration-300"
              >
                <CardContent className="p-6 text-center">
                  <div className="bg-muted rounded-lg p-6 mb-4 aspect-video flex items-center justify-center">
                    <div className="text-muted-foreground text-sm font-medium">
                      <span data-editable={`partnerships[${idx}].name`}>{partner.name}</span>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold mb-2">
                    <span data-editable={`partnerships[${idx}].name`}>{partner.name}</span>
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    <span data-editable={`partnerships[${idx}].description`}>
                      {partner.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
