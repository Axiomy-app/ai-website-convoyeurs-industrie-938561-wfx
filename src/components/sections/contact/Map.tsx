'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Phone, Car, Accessibility, Users, Wrench } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_MAP = {
  title: 'Nous Trouver',
  subtitle: "Visitez notre site de production et nos bureaux d'études",
  address: 'Zone Industrielle des Convoyeurs',
  addressLine2: "15 Rue de l'Innovation",
  city: '69000 Lyon, France',
  phone: '+33 4 78 XX XX XX',
  hours: 'Lundi - Vendredi : 8h00 - 18h00',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.8!2d4.8357!3d45.7640!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDXCsDQ1JzUwLjQiTiA0wrA1MCcwOC41IkU!5e0!3m2!1sfr!2sfr!4v1234567890',
  ctaText: 'Prendre Rendez-vous',
  ctaHref: '/contact',
  facilities: [
    {
      icon: 'Car',
      name: 'Parking visiteurs gratuit',
      description: 'Places réservées aux visiteurs',
    },
    {
      icon: 'Accessibility',
      name: 'Accès PMR',
      description: 'Site accessible aux personnes à mobilité réduite',
    },
    {
      icon: 'Users',
      name: 'Salle de réunion équipée',
      description: 'Espace de présentation moderne',
    },
  ],
} as const;

type MapProps = Partial<typeof DEFAULT_MAP>;

export default function Map(props: MapProps) {
  const config = { ...DEFAULT_MAP, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Car: Car,
      Accessibility: Accessibility,
      Users: Users,
      Wrench: Wrench,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || MapPin;
    return <IconComponent className="h-6 w-6 text-primary" />;
  };

  return (
    <section id="map" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-8 lg:gap-12 lg:grid-cols-2">
          {/* Map */}
          <div className="order-2 lg:order-1">
            <Card className="bg-card text-card-foreground overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video w-full">
                  <iframe
                    src={config.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation de notre entreprise"
                    className="rounded-lg"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info & Facilities */}
          <div className="order-1 lg:order-2 space-y-8">
            {/* Contact Information */}
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Informations de Contact
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">
                        <span data-editable="address">{config.address}</span>
                      </p>
                      <p className="text-muted-foreground">
                        <span data-editable="addressLine2">{config.addressLine2}</span>
                      </p>
                      <p className="text-muted-foreground">
                        <span data-editable="city">{config.city}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                    <span data-editable="phone">{config.phone}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                    <span data-editable="hours">{config.hours}</span>
                  </div>
                </div>

                <Button
                  onClick={handleCTAClick}
                  className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90"
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                </Button>
              </CardContent>
            </Card>

            {/* Facilities */}
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6">Nos Équipements</h3>

                <div className="space-y-4">
                  {config.facilities.map((facility, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                      {getIcon(facility.icon)}
                      <div>
                        <h4 className="font-medium">
                          <span data-editable={`facilities[${idx}].name`}>{facility.name}</span>
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          <span data-editable={`facilities[${idx}].description`}>
                            {facility.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
