'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Facebook, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'Convoyeurs Industriels',
  tagline: "Solutions de convoyage industriel sur mesure - De l'étude à la fabrication",
  description:
    'Spécialiste en conception et fabrication de convoyeurs industriels pour toutes industries. Étude personnalisée, conception sur mesure et fabrication française.',

  // Company Info
  companyLinks: [
    { label: 'À propos', href: '/about' },
    { label: 'Nos services', href: '/services' },
    { label: 'Réalisations', href: '/projects' },
  ],

  // Legal
  legalLinks: [
    { label: 'Mentions légales', href: '/legal' },
    { label: 'Politique de confidentialité', href: '/privacy' },
  ],

  // Contact Info
  contactInfo: [
    { icon: 'phone', text: '+33 1 23 45 67 89', href: 'tel:+33123456789' },
    {
      icon: 'mail',
      text: 'contact@convoyeurs-industriels.fr',
      href: 'mailto:contact@convoyeurs-industriels.fr',
    },
  ],

  // Certifications
  certifications: ['ISO 9001:2015', 'Origine France Garantie', 'Certification CE'],

  // Social Media
  socialLinks: [
    {
      platform: 'LinkedIn',
      href: 'https://linkedin.com/company/convoyeurs-industriels',
      icon: 'linkedin',
    },
    { platform: 'Facebook', href: 'https://facebook.com/convoyeurs-industriels', icon: 'facebook' },
  ],

  copyright: '© 2024 Convoyeurs Industriels. Tous droits réservés.',

  // CTA
  ctaText: 'Demander un devis',
  ctaHref: '/contact',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  const handleSocialClick = (href: string) => {
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  const renderIcon = (iconType: string) => {
    switch (iconType) {
      case 'phone':
        return <Phone className="h-4 w-4" />;
      case 'mail':
        return <Mail className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      default:
        return <MapPin className="h-4 w-4" />;
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4">
              <span data-editable="companyName">{config.companyName}</span>
            </h3>
            <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
              <span data-editable="tagline">{config.tagline}</span>
            </p>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTA Button */}
            <Button
              onClick={() => handleNavigation(config.ctaHref)}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Navigation</h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavigation(link.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold mb-4 mt-8 text-foreground">Informations légales</h4>
            <ul className="space-y-3">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavigation(link.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Certifications */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact</h4>
            <ul className="space-y-3 mb-8">
              {config.contactInfo.map((contact, idx) => (
                <li key={idx}>
                  <a
                    href={contact.href}
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors text-sm"
                    data-editable-href={`contactInfo[${idx}].href`}
                    data-href={contact.href}
                  >
                    {renderIcon(contact.icon)}
                    <span data-editable={`contactInfo[${idx}].text`}>{contact.text}</span>
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold mb-4 text-foreground">Certifications</h4>
            <ul className="space-y-2">
              {config.certifications.map((cert, idx) => (
                <li key={idx} className="text-muted-foreground text-sm">
                  <span data-editable={`certifications[${idx}]`}>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            <span data-editable="copyright">{config.copyright}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:block">Suivez-nous :</span>
            <div className="flex gap-3">
              {config.socialLinks.map((social, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSocialClick(social.href)}
                  className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-accent rounded-md"
                  aria-label={social.platform}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                >
                  {renderIcon(social.icon)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
