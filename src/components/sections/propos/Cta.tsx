'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, ArrowRight, CheckCircle } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  title: 'Prêt à Optimiser Votre Production ?',
  subtitle: 'Contactez-nous pour une étude personnalisée de vos besoins en convoyage industriel',
  primaryCtaText: 'Demander une étude gratuite',
  primaryCtaHref: '/contact',
  secondaryCtaText: 'Nous appeler',
  phone: '01 23 45 67 89',
  phoneHref: 'tel:0123456789',
  benefits: [
    'Étude gratuite et sans engagement',
    'Devis détaillé sous 24h',
    'Accompagnement personnalisé',
  ],
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handlePhoneClick = () => {
    window.location.href = config.phoneHref;
  };

  return (
    <section id="cta" className="bg-primary text-primary-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-card text-card-foreground border-border shadow-2xl">
          <CardContent className="p-8 sm:p-12 lg:p-16">
            <div className="text-center max-w-4xl mx-auto">
              {/* Header */}
              <div className="mb-8">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                  <span data-editable="title">{config.title}</span>
                </h2>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                  <span data-editable="subtitle">{config.subtitle}</span>
                </p>
              </div>

              {/* Benefits */}
              <div className="mb-10">
                <div className="grid gap-4 sm:grid-cols-3 max-w-3xl mx-auto">
                  {config.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 bg-accent text-accent-foreground p-4 rounded-lg"
                    >
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm font-medium" data-editable={`benefits[${idx}]`}>
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  onClick={handlePrimaryClick}
                  data-editable-href="primaryCtaHref"
                  data-href={config.primaryCtaHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold group transition-all duration-300 transform hover:scale-105"
                >
                  <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-sm">ou</span>
                </div>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handlePhoneClick}
                  data-editable-href="phoneHref"
                  data-href={config.phoneHref}
                  className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-6 py-4 text-lg font-medium group transition-all duration-300"
                >
                  <Phone className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  <div className="flex flex-col items-start">
                    <span data-editable="secondaryCtaText" className="text-sm">
                      {config.secondaryCtaText}
                    </span>
                    <span data-editable="phone" className="font-semibold">
                      {config.phone}
                    </span>
                  </div>
                </Button>
              </div>

              {/* Trust indicator */}
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  ✓ Réponse garantie sous 2h en jours ouvrés
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
