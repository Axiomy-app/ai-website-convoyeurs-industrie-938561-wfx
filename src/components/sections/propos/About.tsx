'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Target, Users, Award } from 'lucide-react';

const DEFAULT_ABOUT = {
  title: 'Notre Histoire et Notre Mission',
  story:
    "Fondée en 2008 par une équipe d'ingénieurs passionnés de mécanique industrielle, Convoyeurs Industriels s'est imposée comme un acteur de référence dans la conception et fabrication de solutions de convoyage sur mesure. Notre expertise technique et notre approche personnalisée nous permettent de répondre aux défis les plus complexes de nos clients industriels.",
  mission:
    'Concevoir et fabriquer des solutions de convoyage innovantes qui optimisent la productivité de nos clients tout en respectant les plus hauts standards de qualité et de sécurité.',
  missionTitle: 'Notre Mission',
  valuesTitle: 'Nos Valeurs',
  values: [
    {
      icon: 'target',
      title: 'Excellence Technique',
      description:
        'Nous mettons notre expertise au service de solutions innovantes et performantes',
    },
    {
      icon: 'users',
      title: 'Approche Personnalisée',
      description:
        'Chaque projet est unique et mérite une attention particulière adaptée aux besoins spécifiques',
    },
    {
      icon: 'check',
      title: 'Qualité & Fiabilité',
      description: 'Nos équipements sont conçus pour durer et garantir une productivité optimale',
    },
    {
      icon: 'award',
      title: 'Service Client',
      description: "Un accompagnement complet de l'étude à la maintenance pour votre satisfaction",
    },
  ],
  experienceYears: '15+',
  experienceLabel: "Années d'expérience",
  projectsCount: '500+',
  projectsLabel: 'Projets réalisés',
  clientsCount: '200+',
  clientsLabel: 'Clients satisfaits',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'target':
        return <Target className="h-8 w-8 text-primary" />;
      case 'users':
        return <Users className="h-8 w-8 text-primary" />;
      case 'check':
        return <CheckCircle className="h-8 w-8 text-primary" />;
      case 'award':
        return <Award className="h-8 w-8 text-primary" />;
      default:
        return <Target className="h-8 w-8 text-primary" />;
    }
  };

  return (
    <section id="about" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              <span data-editable="story">{config.story}</span>
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
              <span data-editable="experienceYears">{config.experienceYears}</span>
            </div>
            <p className="text-muted-foreground font-medium">
              <span data-editable="experienceLabel">{config.experienceLabel}</span>
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
              <span data-editable="projectsCount">{config.projectsCount}</span>
            </div>
            <p className="text-muted-foreground font-medium">
              <span data-editable="projectsLabel">{config.projectsLabel}</span>
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
              <span data-editable="clientsCount">{config.clientsCount}</span>
            </div>
            <p className="text-muted-foreground font-medium">
              <span data-editable="clientsLabel">{config.clientsLabel}</span>
            </p>
          </div>
        </div>

        {/* Mission */}
        <div className="mb-16">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 lg:p-12">
              <div className="text-center">
                <Badge variant="secondary" className="mb-6 text-lg px-4 py-2">
                  <span data-editable="missionTitle">{config.missionTitle}</span>
                </Badge>
                <p className="text-xl lg:text-2xl leading-relaxed">
                  <span data-editable="mission">{config.mission}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              <span data-editable="valuesTitle">{config.valuesTitle}</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {config.values.map((value, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">{getIcon(value.icon)}</div>
                  <h4 className="text-xl font-semibold mb-3">
                    <span data-editable={`values[${idx}].title`}>{value.title}</span>
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`values[${idx}].description`}>{value.description}</span>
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
