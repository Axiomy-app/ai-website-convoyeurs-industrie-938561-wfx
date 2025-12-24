'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Cog, Factory, Truck, Wrench } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES = {
  title: "Nos Domaines d'Expertise",
  subtitle: 'Solutions complètes pour tous vos besoins de convoyage industriel',
  ctaText: 'Demander un devis',
  ctaHref: '/contact',
  services: [
    {
      id: '1',
      title: 'Étude & Conception',
      description:
        'Analyse approfondie de vos besoins et conception sur mesure de solutions de convoyage adaptées à votre industrie.',
      icon: 'cog',
      features: ['Analyse des besoins', 'Plans techniques', 'Simulation 3D'],
      industries: ['Agroalimentaire', 'Automobile', 'Pharmaceutique'],
    },
    {
      id: '2',
      title: 'Fabrication Sur Mesure',
      description:
        'Production de convoyeurs industriels haute qualité dans nos ateliers avec des matériaux premium et finitions soignées.',
      icon: 'factory',
      features: ['Matériaux premium', 'Contrôle qualité', 'Tests de performance'],
      industries: ['Logistique', 'Chimie', 'Textile'],
    },
    {
      id: '3',
      title: 'Installation & Maintenance',
      description:
        'Installation professionnelle et service de maintenance préventive pour garantir la longévité de vos équipements.',
      icon: 'wrench',
      features: ['Installation clé en main', 'Formation équipes', 'Maintenance préventive'],
      industries: ['Métallurgie', 'Cosmétique', 'Électronique'],
    },
  ],
} as const;

type ServicesProps = Partial<typeof DEFAULT_SERVICES>;

export default function Services(props: ServicesProps) {
  const config = { ...DEFAULT_SERVICES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'cog':
        return <Cog className="h-8 w-8" />;
      case 'factory':
        return <Factory className="h-8 w-8" />;
      case 'wrench':
        return <Wrench className="h-8 w-8" />;
      default:
        return <Truck className="h-8 w-8" />;
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="services" className="bg-background text-foreground py-20">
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

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.services.map((service, idx) => (
            <Card
              key={service.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="text-center pb-4">
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {getIcon(service.icon)}
                </div>
                <CardTitle className="text-xl sm:text-2xl mb-2">
                  <span data-editable={`services[${idx}].title`}>{service.title}</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  <span data-editable={`services[${idx}].description`}>{service.description}</span>
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features */}
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Prestations incluses :</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIdx) => (
                      <li
                        key={featureIdx}
                        className="flex items-center text-sm text-muted-foreground"
                      >
                        <ArrowRight className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        <span data-editable={`services[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Industries */}
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Secteurs d'activité :</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.industries.map((industry, industryIdx) => (
                      <Badge key={industryIdx} variant="secondary" className="text-xs">
                        <span data-editable={`services[${idx}].industries[${industryIdx}]`}>
                          {industry}
                        </span>
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-muted text-muted-foreground rounded-lg p-8 sm:p-12">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">
            Prêt à démarrer votre projet ?
          </h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Contactez-nous pour une étude personnalisée de vos besoins en convoyage industriel.
          </p>
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
