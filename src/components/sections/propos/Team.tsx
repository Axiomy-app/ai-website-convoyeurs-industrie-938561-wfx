'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, Linkedin } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TEAM = {
  title: "Notre Équipe d'Experts",
  subtitle: 'Des professionnels passionnés au service de vos projets industriels',
  description:
    'Notre équipe pluridisciplinaire combine expertise technique et savoir-faire industriel pour concevoir et fabriquer vos solutions de convoyage sur mesure.',
  members: [
    {
      id: '1',
      name: 'Jean-Pierre Martin',
      role: "Ingénieur Bureau d'Études",
      speciality: 'Conception mécanique',
      experience: "15 ans d'expérience",
      imageUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      email: 'jp.martin@convoyeurs.fr',
      phone: '+33 1 23 45 67 89',
      linkedin: 'jean-pierre-martin',
    },
    {
      id: '2',
      name: 'Marie Dubois',
      role: 'Responsable Production',
      speciality: 'Fabrication industrielle',
      experience: "12 ans d'expérience",
      imageUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      email: 'm.dubois@convoyeurs.fr',
      phone: '+33 1 23 45 67 90',
      linkedin: 'marie-dubois',
    },
    {
      id: '3',
      name: 'Thomas Leroy',
      role: 'Technicien Spécialisé',
      speciality: 'Automatisation',
      experience: "8 ans d'expérience",
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      email: 't.leroy@convoyeurs.fr',
      phone: '+33 1 23 45 67 91',
      linkedin: 'thomas-leroy',
    },
    {
      id: '4',
      name: 'Sophie Bernard',
      role: 'Chargée de Projets',
      speciality: 'Relation client',
      experience: "10 ans d'expérience",
      imageUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      email: 's.bernard@convoyeurs.fr',
      phone: '+33 1 23 45 67 92',
      linkedin: 'sophie-bernard',
    },
  ],
} as const;

type TeamProps = Partial<typeof DEFAULT_TEAM>;

export default function Team(props: TeamProps) {
  const config = { ...DEFAULT_TEAM, ...props };

  return (
    <section id="team" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {config.members.map((member, idx) => (
            <Card
              key={member.id}
              className="bg-card text-card-foreground hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                {/* Profile Image */}
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <Image
                    src={member.imageUrl}
                    alt={`Photo de ${member.name}`}
                    fill
                    className="rounded-full object-cover"
                    data-editable-src={`members[${idx}].imageUrl`}
                  />
                </div>

                {/* Member Info */}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold mb-2">
                    <span data-editable={`members[${idx}].name`}>{member.name}</span>
                  </h3>
                  <p className="text-primary font-medium mb-2">
                    <span data-editable={`members[${idx}].role`}>{member.role}</span>
                  </p>
                  <Badge variant="secondary" className="mb-2">
                    <span data-editable={`members[${idx}].speciality`}>{member.speciality}</span>
                  </Badge>
                  <p className="text-sm text-muted-foreground">
                    <span data-editable={`members[${idx}].experience`}>{member.experience}</span>
                  </p>
                </div>

                {/* Contact Info */}
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span data-editable={`members[${idx}].email`}>{member.email}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span data-editable={`members[${idx}].phone`}>{member.phone}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Linkedin className="w-4 h-4" />
                    <span data-editable={`members[${idx}].linkedin`}>{member.linkedin}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted text-muted-foreground rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">Une équipe à votre écoute</h3>
            <p className="text-lg">
              Chaque projet est unique. Notre équipe vous accompagne de l'analyse de vos besoins
              jusqu'à la livraison de votre solution de convoyage industriel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
