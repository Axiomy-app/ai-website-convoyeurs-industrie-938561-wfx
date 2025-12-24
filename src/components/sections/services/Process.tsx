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
        'Développement des plans détaillés et modélisation 3D de votre convoyeur sur mesure avec validation technique.',
      icon: 'Cog',
      duration: '2-3 semaines',
      deliverables: ['Plans techniques', 'Modélisation 3D', 'Validation client'],
    },
    {
      id: '3',
      title: 'Fabrication',
      description:
        'Production en atelier avec contrôle qualité à chaque étape et respect des normes industrielles en vigueur.',
      icon: 'CheckCircle',
      duration: '3-6 semaines',
      deliverables: ['Fabrication', 'Tests qualité', 'Documentation technique'],
    },
    {
      id: '4',
      title: 'Livraison & Installation',
      description:
        'Transport sécurisé, installation sur site et formation de vos équipes pour une mise en service optimale.',
      icon: 'Truck',
      duration: '1 semaine',
      deliverables: ['Installation', 'Formation', 'Mise en service'],
    },
  ],
  ctaText: 'Démarrer Votre Projet',
  ctaHref: '/contact',
  processNote: "Chaque étape fait l'objet d'une validation client avant passage à la suivante",
} as const;

type ProcessProps = Partial<typeof DEFAULT_PROCESS>;

const getIcon = (iconName: string) => {
  const icons = {
    ClipboardList,
    Cog,
    CheckCircle,
    Truck,
  };
  const IconComponent = icons[iconName as keyof typeof icons] || ClipboardList;
  return IconComponent;
};

export default function Process(props: ProcessProps) {
  const config = { ...DEFAULT_PROCESS, ...props };
  const navigate = useSmartNavigation();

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
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid gap-8 md:gap-12">
          {config.steps.map((step, idx) => {
            const IconComponent = getIcon(step.icon);
            const isEven = idx % 2 === 0;

            return (
              <div
                key={step.id}
                className={`grid gap-8 lg:gap-12 lg:grid-cols-2 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}
              >
                {/* Content */}
                <div className={`space-y-6 ${!isEven ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-full">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      <span data-editable={`steps[${idx}].duration`}>{step.duration}</span>
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                      <span className="text-primary mr-3">0{step.id}.</span>
                      <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                    </h3>
                    <p className="text-lg text-muted-foreground mb-6">
                      <span data-editable={`steps[${idx}].description`}>{step.description}</span>
                    </p>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <h4 className="font-semibold mb-3 text-foreground">Livrables :</h4>
                    <ul className="space-y-2">
                      {step.deliverables.map((deliverable, delivIdx) => (
                        <li key={delivIdx} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span
                            className="text-muted-foreground"
                            data-editable={`steps[${idx}].deliverables[${delivIdx}]`}
                          >
                            {deliverable}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Visual Element */}
                <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <Card className="bg-card text-card-foreground border-border">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-center w-24 h-24 bg-primary/10 text-primary rounded-full mx-auto mb-6">
                        <IconComponent className="w-12 h-12" />
                      </div>
                      <div className="text-center">
                        <div className="text-4xl font-bold text-primary mb-2">0{step.id}</div>
                        <div className="text-lg font-semibold text-foreground">
                          <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Connector Arrow (except for last item) */}
                {idx < config.steps.length - 1 && (
                  <div className="hidden lg:block lg:col-span-2 flex justify-center py-4">
                    <ArrowRight className="w-8 h-8 text-primary" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Process Note */}
        <div className="mt-16 text-center">
          <div className="bg-muted text-muted-foreground p-6 rounded-lg max-w-3xl mx-auto">
            <p className="text-sm font-medium">
              <span data-editable="processNote">{config.processNote}</span>
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
