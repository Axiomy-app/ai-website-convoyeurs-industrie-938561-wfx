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
          <Card className="bg-card text-card-foreground border-0 shadow-2xl">
            <CardContent className="p-8 sm:p-12 lg:p-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                  <span data-editable="title">{config.title}</span>
                </h2>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  <span data-editable="subtitle">{config.subtitle}</span>
                </p>
              </div>

              <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Pourquoi nous choisir ?
                  </h3>
                  <ul className="space-y-4">
                    {config.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                        <span
                          className="text-muted-foreground text-lg"
                          data-editable={`benefits[${idx}]`}
                        >
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <Button
                      size="lg"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 text-lg py-6"
                      onClick={handlePrimaryClick}
                      data-editable-href="primaryCtaHref"
                      data-href={config.primaryCtaHref}
                    >
                      <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-card text-muted-foreground">ou</span>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-lg py-6"
                      onClick={handlePhoneClick}
                      data-editable-href="phoneHref"
                      data-href={config.phoneHref}
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                    </Button>

                    <div className="text-center pt-2">
                      <p className="text-sm text-muted-foreground">
                        Appelez-nous directement au{' '}
                        <a
                          href={config.phoneHref}
                          className="font-semibold text-primary hover:underline"
                          data-editable-href="phoneHref"
                          data-href={config.phoneHref}
                        >
                          <span data-editable="phone">{config.phone}</span>
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-border">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-primary">24h</div>
                    <div className="text-sm text-muted-foreground">Délai de réponse</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-primary">100%</div>
                    <div className="text-sm text-muted-foreground">Sur mesure</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-primary">15+</div>
                    <div className="text-sm text-muted-foreground">Années d'expérience</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
