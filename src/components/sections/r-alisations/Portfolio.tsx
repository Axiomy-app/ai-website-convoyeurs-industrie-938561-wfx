'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Filter, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const DEFAULT_PORTFOLIO = {
  title: 'Portfolio de Nos Projets',
  subtitle:
    "Découvrez nos réalisations de convoyeurs industriels sur mesure pour différents secteurs d'activité",
  filters: ['Tous', 'Agroalimentaire', 'Automobile', 'Logistique', 'Métallurgie', 'Pharmaceutique'],
  projects: [
    {
      id: '1',
      title: 'Convoyeur à bandes modulaires - Industrie agroalimentaire',
      category: 'Agroalimentaire',
      description:
        'Système de convoyage hygiénique pour ligne de production alimentaire avec lavage intégré',
      imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
      imageAlt: 'Convoyeur agroalimentaire',
      tags: ['Hygiénique', 'Modulaire', 'Inox'],
    },
    {
      id: '2',
      title: 'Convoyeur à rouleaux motorisés - Secteur automobile',
      category: 'Automobile',
      description: 'Ligne de convoyage robuste pour transport de pièces automobiles lourdes',
      imageUrl: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&h=600&fit=crop',
      imageAlt: 'Convoyeur automobile',
      tags: ['Robuste', 'Motorisé', 'Haute charge'],
    },
    {
      id: '3',
      title: 'Système de tri automatisé - Logistique e-commerce',
      category: 'Logistique',
      description: 'Convoyeur intelligent avec système de tri pour centre de distribution',
      imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
      imageAlt: 'Convoyeur logistique',
      tags: ['Automatisé', 'Tri', 'Haute cadence'],
    },
    {
      id: '4',
      title: 'Convoyeur à chaînes - Métallurgie',
      category: 'Métallurgie',
      description: 'Transport de pièces métalliques en environnement haute température',
      imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=600&fit=crop',
      imageAlt: 'Convoyeur métallurgie',
      tags: ['Haute température', 'Chaînes', 'Résistant'],
    },
    {
      id: '5',
      title: 'Convoyeur pharmaceutique - Salle blanche',
      category: 'Pharmaceutique',
      description: 'Système de convoyage stérile pour environnement pharmaceutique contrôlé',
      imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop',
      imageAlt: 'Convoyeur pharmaceutique',
      tags: ['Stérile', 'Salle blanche', 'Précision'],
    },
    {
      id: '6',
      title: 'Convoyeur courbe - Multi-industries',
      category: 'Logistique',
      description: "Solution de convoyage courbe pour optimisation d'espace en entrepôt",
      imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
      imageAlt: 'Convoyeur courbe',
      tags: ['Courbe', 'Optimisation', 'Modulaire'],
    },
  ],
} as const;

type PortfolioProps = Partial<typeof DEFAULT_PORTFOLIO>;

export default function Portfolio(props: PortfolioProps) {
  const config = { ...DEFAULT_PORTFOLIO, ...props };
  const [activeFilter, setActiveFilter] = useState('Tous');

  const filteredProjects =
    activeFilter === 'Tous'
      ? config.projects
      : config.projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <div className="flex items-center gap-2 mr-4 text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filtrer par secteur:</span>
          </div>
          {config.filters.map((filter, idx) => (
            <Button
              key={idx}
              variant={activeFilter === filter ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter(filter)}
              className="transition-all duration-200"
            >
              <span data-editable={`filters[${idx}]`}>{filter}</span>
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Card
              key={project.id}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  width={800}
                  height={600}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  data-editable-src={`projects[${idx}].imageUrl`}
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-primary text-primary-foreground">
                    <span data-editable={`projects[${idx}].category`}>{project.category}</span>
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button size="sm" className="bg-background text-foreground hover:bg-accent">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Voir le projet
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 line-clamp-2">
                  <span data-editable={`projects[${idx}].title`}>{project.title}</span>
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  <span data-editable={`projects[${idx}].description`}>{project.description}</span>
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <Badge key={tagIdx} variant="outline" className="text-xs">
                      <span data-editable={`projects[${idx}].tags[${tagIdx}]`}>{tag}</span>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              Aucun projet trouvé pour ce secteur d'activité.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
