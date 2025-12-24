'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Users, ArrowRight, Building2, Phone, Mail } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CONTACT = {
  title: 'Contactez-Nous',
  subtitle:
    'Nos experts sont à votre disposition pour étudier votre projet de convoyage industriel.',
  description:
    "Notre équipe d'ingénieurs spécialisés analyse vos besoins spécifiques et vous accompagne de la conception à la réalisation de vos solutions de convoyage.",
  heroImageUrl:
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1200&auto=format&fit=crop',
  heroImageAlt: "Bureau d'études et équipe d'ingénieurs",
  ctaText: 'Demander un Devis',
  ctaHref: '/devis',
  secondaryCtaText: 'Voir Nos Réalisations',
  secondaryCtaHref: '/realisations',
  breadcrumbs: [
    { label: 'Accueil', href: '/' },
    { label: 'Contact', href: '/contact' },
  ],
  features: [
    {
      icon: 'Users',
      title: 'Équipe Dédiée',
      description: 'Ingénieurs spécialisés en convoyage industriel',
    },
    {
      icon: 'Clock',
      title: 'Réactivité',
      description: 'Réponse sous 24h pour vos demandes',
    },
    {
      icon: 'Building2',
      title: 'Expertise Métier',
      description: "Plus de 15 ans d'expérience industrielle",
    },
  ],
  stats: [
    { number: '500+', label: 'Projets Réalisés' },
    { number: '24h', label: 'Délai de Réponse' },
    { number: '15+', label: "Années d'Expérience" },
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const navigate = useSmartNavigation();

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCtaClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const handleBreadcrumbClick = (href: string) => {
    navigate(href);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Users: Users,
      Clock: Clock,
      Building2: Building2,
      MapPin: MapPin,
      Phone: Phone,
      Mail: Mail,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Building2;
    return <IconComponent className="h-6 w-6" />;
  };

  return (
    <section id="contact" className="bg-background text-foreground">
      {/* Breadcrumb */}
      <div className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            {config.breadcrumbs.map((crumb, idx) => (
              <div key={idx} className="flex items-center">
                {idx > 0 && <ArrowRight className="h-4 w-4 mx-2 text-muted-foreground" />}
                <button
                  onClick={() => handleBreadcrumbClick(crumb.href)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-editable-href={`breadcrumbs[${idx}].href`}
                  data-href={crumb.href}
                >
                  <span data-editable={`breadcrumbs[${idx}].label`}>{crumb.label}</span>
                </button>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
              <p className="text-lg text-muted-foreground">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {config.stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary">
                    <span data-editable={`stats[${idx}].number`}>{stat.number}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handleCtaClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleSecondaryCtaClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-muted">
              <Image
                src={config.heroImageUrl}
                alt={config.heroImageAlt}
                width={600}
                height={400}
                className="object-cover w-full h-[400px] lg:h-[500px]"
                data-editable-src="heroImageUrl"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid gap-8 md:grid-cols-3">
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        {getIcon(feature.icon)}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg">
                        <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                      </h3>
                      <p className="text-muted-foreground">
                        <span data-editable={`features[${idx}].description`}>
                          {feature.description}
                        </span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold">Prêt à Démarrer Votre Projet ?</h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Contactez nos experts dès aujourd'hui pour une étude personnalisée de vos besoins en
              convoyage industriel.
            </p>
            <Button
              size="lg"
              variant="secondary"
              onClick={handleCtaClick}
              className="bg-background text-foreground hover:bg-background/90"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
