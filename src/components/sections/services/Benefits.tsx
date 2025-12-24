'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, Users, Wrench, Award, Shield } from 'lucide-react';

const DEFAULT_BENEFITS = {
  title: 'Pourquoi Choisir Nos Services',
  subtitle: 'Les avantages qui font la différence dans la fabrication de convoyeurs industriels',
  benefits: [
    {
      icon: 'CheckCircle',
      title: 'Étude Personnalisée',
      description:
        'Analyse approfondie de vos besoins spécifiques pour une solution sur mesure parfaitement adaptée à votre industrie.',
    },
    {
      icon: 'Wrench',
      title: 'Fabrication Experte',
      description:
        'Conception et fabrication complète dans nos ateliers avec des matériaux de qualité industrielle.',
    },
    {
      icon: 'Clock',
      title: 'Délais Respectés',
      description:
        'Planification rigoureuse et suivi de production pour garantir la livraison dans les temps convenus.',
    },
    {
      icon: 'Users',
      title: 'Support Technique',
      description:
        "Accompagnement complet de l'installation à la maintenance avec notre équipe d'experts techniques.",
    },
    {
      icon: 'Award',
      title: 'Qualité Certifiée',
      description:
        'Respect des normes industrielles les plus strictes pour une fiabilité et durabilité maximales.',
    },
    {
      icon: 'Shield',
      title: 'Garantie Étendue',
      description:
        'Protection complète de votre investissement avec une garantie étendue sur tous nos équipements.',
    },
  ],
} as const;

type BenefitsProps = Partial<typeof DEFAULT_BENEFITS>;

export default function Benefits(props: BenefitsProps) {
  const config = { ...DEFAULT_BENEFITS, ...props };

  const getIcon = (iconName: string) => {
    const icons = {
      CheckCircle,
      Clock,
      Users,
      Wrench,
      Award,
      Shield,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || CheckCircle;
    return <IconComponent className="h-8 w-8 text-primary" />;
  };

  return (
    <section id="benefits" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <span data-editable="badgeText">Nos Avantages</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.benefits.map((benefit, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center space-y-4">
                  {/* Icon */}
                  <div className="bg-primary/10 p-4 rounded-full">{getIcon(benefit.icon)}</div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`benefits[${idx}].title`}>{benefit.title}</span>
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`benefits[${idx}].description`}>
                      {benefit.description}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <div className="bg-muted text-muted-foreground rounded-lg p-8">
            <h3 className="text-2xl font-semibold mb-4">
              <span data-editable="bottomTitle">Une Approche Complète</span>
            </h3>
            <p className="text-lg max-w-2xl mx-auto">
              <span data-editable="bottomDescription">
                De l'étude initiale à la mise en service, nous vous accompagnons à chaque étape pour
                garantir le succès de votre projet de convoyage industriel.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
