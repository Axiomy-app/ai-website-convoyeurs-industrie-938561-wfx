'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, CheckCircle, ArrowRight } from 'lucide-react';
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
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card text-card-foreground border-border shadow-2xl">
            <CardContent className="p-8 sm:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                  <span data-editable="title">{config.title}</span>
                </h2>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                  <span data-editable="subtitle">{config.subtitle}</span>
                </p>
              </div>

              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
                <div className="space-y-4">
                  {config.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground font-medium">
                        <span data-editable={`benefits[${idx}]`}>{benefit}</span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <Button
                    onClick={handlePrimaryClick}
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 group"
                    data-editable-href="primaryCtaHref"
                    data-href={config.primaryCtaHref}
                  >
                    <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>

                  <div className="flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">ou</span>
                  </div>

                  <Button
                    onClick={handlePhoneClick}
                    variant="outline"
                    size="lg"
                    className="w-full border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                    data-editable-href="phoneHref"
                    data-href={config.phoneHref}
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                    <span className="ml-2 font-mono">
                      <span data-editable="phone">{config.phone}</span>
                    </span>
                  </Button>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-border text-center">
                <p className="text-sm text-muted-foreground">
                  Réponse garantie sous 24h • Plus de 15 ans d'expérience
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
