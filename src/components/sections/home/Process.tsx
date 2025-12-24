'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, ClipboardList, Cog, Truck, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PROCESS = {
  title: 'Notre Méthode Éprouvée',
  subtitle: 'Un processus structuré pour garantir votre satisfaction',
  description:
    "De l'analyse de vos besoins à la livraison de votre convoyeur, nous suivons une méthode rigoureuse pour assurer la qualité et la performance de nos solutions industrielles.",
  steps: [
    {
      id: '1',
      title: 'Étude du Besoin',
      description:
        'Analyse approfondie de vos contraintes techniques, environnementales et de production pour définir la solution optimale.',
      icon: 'ClipboardList',
      duration: '1-2 semaines',
      deliverables: ['Cahier des charges', 'Analyse de faisabilité', 'Recommandations techniques'],
    },
    {
      id: '2',
      title: 'Conception & Design',
      description:
        'Développement des plans détaillés, calculs de résistance et validation de la solution avec vos équipes techniques.',
      icon: 'Cog',
      duration: '2-3 semaines',
      deliverables: ['Plans techniques', 'Modélisation 3D', 'Validation client'],
    },
    {
      id: '3',
      title: 'Fabrication',
      description:
        'Production en atelier avec contrôle qualité à chaque étape, utilisation de matériaux certifiés et respect des normes industrielles.',
      icon: 'CheckCircle',
      duration: '3-6 semaines',
      deliverables: ['Fabrication contrôlée', 'Tests qualité', 'Documentation technique'],
    },
    {
      id: '4',
      title: 'Livraison & Installation',
      description:
        'Transport sécurisé, installation sur site et formation de vos équipes pour une mise en service optimale.',
      icon: 'Truck',
      duration: '1 semaine',
      deliverables: ['Installation complète', 'Formation équipes', 'Garantie & SAV'],
    },
  ],
  ctaText: 'Démarrer Votre Projet',
  ctaHref: '/contact',
  processHighlight:
    'Chaque étape est validée avec vous pour garantir un résultat parfaitement adapté à vos besoins',
} as const;

type ProcessProps = Partial<typeof DEFAULT_PROCESS>;

export default function Process(props: ProcessProps) {
  const config = { ...DEFAULT_PROCESS, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      ClipboardList: ClipboardList,
      Cog: Cog,
      CheckCircle: CheckCircle,
      Truck: Truck,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || ClipboardList;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="process" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-foreground max-w-4xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid gap-8 md:gap-12 mb-16">
          {config.steps.map((step, idx) => (
            <div key={step.id} className="relative">
              {/* Connection Line */}
              {idx < config.steps.length - 1 && (
                <div className="hidden md:block absolute left-1/2 top-full w-px h-12 bg-border transform -translate-x-1/2 z-10" />
              )}

              <Card className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="grid gap-6 md:grid-cols-12 items-center">
                    {/* Step Number & Icon */}
                    <div className="md:col-span-2 flex flex-col items-center text-center">
                      <div className="bg-primary text-primary-foreground rounded-full p-4 mb-4">
                        {getIcon(step.icon)}
                      </div>
                      <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                        <span data-editable={`steps[${idx}].id`}>Étape {step.id}</span>
                      </Badge>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-7">
                      <h3 className="text-2xl font-bold mb-3">
                        <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                      </h3>
                      <p className="text-muted-foreground mb-4 text-lg">
                        <span data-editable={`steps[${idx}].description`}>{step.description}</span>
                      </p>

                      {/* Deliverables */}
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm uppercase tracking-wide text-primary">
                          Livrables
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {step.deliverables.map((deliverable, delivIdx) => (
                            <Badge
                              key={delivIdx}
                              variant="outline"
                              className="border-border text-foreground"
                            >
                              <span data-editable={`steps[${idx}].deliverables[${delivIdx}]`}>
                                {deliverable}
                              </span>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="md:col-span-3 text-center md:text-right">
                      <div className="bg-accent text-accent-foreground rounded-lg p-4">
                        <div className="text-sm font-medium text-muted-foreground mb-1">Durée</div>
                        <div className="text-xl font-bold">
                          <span data-editable={`steps[${idx}].duration`}>{step.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Process Highlight */}
        <div className="bg-primary text-primary-foreground rounded-lg p-8 text-center mb-12">
          <p className="text-lg font-medium">
            <span data-editable="processHighlight">{config.processHighlight}</span>
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
