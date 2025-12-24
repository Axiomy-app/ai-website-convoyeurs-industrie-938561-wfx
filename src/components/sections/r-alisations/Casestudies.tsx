'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users, ArrowRight, Clock, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CASE_STUDIES = {
  title: 'Études de Cas Détaillées',
  subtitle: 'Découvrez nos réalisations de convoyeurs industriels sur mesure',
  caseStudies: [
    {
      id: '1',
      title: 'Ligne de Convoyage Automobile',
      client: 'Groupe PSA',
      industry: 'Automobile',
      location: 'Mulhouse, France',
      duration: '6 mois',
      teamSize: '8 ingénieurs',
      description:
        "Conception et fabrication d'une ligne de convoyage automatisée pour l'assemblage de pièces automobiles avec système de tri intelligent.",
      imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
      imageAlt: 'Ligne de convoyage automobile',
      challenges: [
        "Intégration dans l'espace existant",
        'Cadence de 120 pièces/minute',
        'Système de traçabilité RFID',
      ],
      solutions: [
        'Convoyeur modulaire adaptable',
        'Motorisation synchrone haute précision',
        'Interface de contrôle intuitive',
      ],
      results: ['Productivité +35%', 'Réduction des erreurs de 90%', 'ROI atteint en 18 mois'],
      tags: ['Automobile', 'Automatisation', 'RFID'],
      detailsHref: '/realisations/convoyage-automobile',
    },
    {
      id: '2',
      title: 'Système de Tri Agroalimentaire',
      client: 'Coopérative Agricole',
      industry: 'Agroalimentaire',
      location: 'Bretagne, France',
      duration: '4 mois',
      teamSize: '6 ingénieurs',
      description:
        "Développement d'un système de convoyage et tri automatique pour fruits et légumes avec contrôle qualité par vision industrielle.",
      imageUrl: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=800&h=600&fit=crop',
      imageAlt: 'Système de tri agroalimentaire',
      challenges: [
        'Respect normes alimentaires',
        'Tri par calibre et qualité',
        'Nettoyage haute pression',
      ],
      solutions: [
        'Matériaux inox alimentaire',
        'Caméras haute résolution',
        'Conception hygiénique',
      ],
      results: ['Capacité 5 tonnes/heure', 'Précision tri 99.5%', 'Conformité HACCP'],
      tags: ['Agroalimentaire', 'Vision', 'Inox'],
      detailsHref: '/realisations/tri-agroalimentaire',
    },
  ],
  ctaText: 'Voir Tous Nos Projets',
  ctaHref: '/realisations',
} as const;

type CaseStudiesProps = Partial<typeof DEFAULT_CASE_STUDIES>;

export default function Casestudies(props: CaseStudiesProps) {
  const config = { ...DEFAULT_CASE_STUDIES, ...props };
  const navigate = useSmartNavigation();

  const handleDetailsClick = (href: string) => {
    navigate(href);
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="case-studies" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid gap-12 lg:gap-16">
          {config.caseStudies.map((study, idx) => (
            <Card key={study.id} className="bg-card text-card-foreground overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative h-64 lg:h-auto">
                  <Image
                    src={study.imageUrl}
                    alt={study.imageAlt}
                    data-editable-src={`caseStudies[${idx}].imageUrl`}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12">
                  <CardHeader className="p-0 mb-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {study.tags.map((tag, tagIdx) => (
                        <Badge
                          key={tagIdx}
                          variant="secondary"
                          className="bg-primary/10 text-primary"
                        >
                          <span data-editable={`caseStudies[${idx}].tags[${tagIdx}]`}>{tag}</span>
                        </Badge>
                      ))}
                    </div>
                    <CardTitle className="text-2xl lg:text-3xl mb-2">
                      <span data-editable={`caseStudies[${idx}].title`}>{study.title}</span>
                    </CardTitle>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span data-editable={`caseStudies[${idx}].client`}>{study.client}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span data-editable={`caseStudies[${idx}].location`}>{study.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span data-editable={`caseStudies[${idx}].duration`}>{study.duration}</span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="p-0">
                    <p className="text-muted-foreground mb-8 leading-relaxed">
                      <span data-editable={`caseStudies[${idx}].description`}>
                        {study.description}
                      </span>
                    </p>

                    {/* Results */}
                    <div className="mb-8">
                      <h4 className="font-semibold mb-4 text-primary">Résultats Obtenus</h4>
                      <div className="grid sm:grid-cols-3 gap-4">
                        {study.results.map((result, resultIdx) => (
                          <div key={resultIdx} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                            <span data-editable={`caseStudies[${idx}].results[${resultIdx}]`}>
                              {result}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button
                      onClick={() => handleDetailsClick(study.detailsHref)}
                      data-editable-href={`caseStudies[${idx}].detailsHref`}
                      data-href={study.detailsHref}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Voir les Détails
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
