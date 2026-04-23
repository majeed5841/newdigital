import { Link } from 'react-router-dom';
import { TrendingUp, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { to: '/services/seo', label: 'SEO Services' },
      { to: '/services/ppc', label: 'PPC Advertising' },
      { to: '/services/social-media', label: 'Social Media Marketing' },
      { to: '/services/web-development', label: 'Web Development' },
      { to: '/services/conversion-optimization', label: 'Conversion Optimization' },
    ],
    company: [
      { to: '/about', label: 'About Us' },
      { to: '/case-studies', label: 'Case Studies' },
      { to: '/blog', label: 'Blog' },
      { to: '/careers', label: 'Careers' },
      { to: '/contact', label: 'Contact' },
    ],
    resources: [
      { to: '/free-audit', label: 'Free Audit' },
      { to: '/roi-calculator', label: 'ROI Calculator' },
      { to: '/usa-map', label: 'Service Map' },
      { to: '/privacy-policy', label: 'Privacy Policy' },
      { to: '/terms', label: 'Terms of Service' },
    ],
  };

  return (
    <footer className="bg-background-lighter border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-secondary">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">{siteData.name}</span>
            </Link>
            <p className="text-text-secondary mb-6 max-w-sm">
              {siteData.description}
            </p>
            <div className="space-y-3">
              <a href={`mailto:${siteData.email}`} className="flex items-center space-x-3 text-text-secondary hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
                <span>{siteData.email}</span>
              </a>
              <a href={`tel:${siteData.phone}`} className="flex items-center space-x-3 text-text-secondary hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
                <span>{siteData.phone}</span>
              </a>
              <div className="flex items-center space-x-3 text-text-secondary">
                <MapPin className="w-5 h-5" />
                <span>{siteData.address}</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-text-secondary hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-text-secondary hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-text-secondary hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-sm">
            © {currentYear} {siteData.name}. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#" className="p-2 glass rounded-lg hover:bg-white/10 transition-colors">
              <Facebook className="w-5 h-5 text-text-secondary" />
            </a>
            <a href="#" className="p-2 glass rounded-lg hover:bg-white/10 transition-colors">
              <Twitter className="w-5 h-5 text-text-secondary" />
            </a>
            <a href="#" className="p-2 glass rounded-lg hover:bg-white/10 transition-colors">
              <Linkedin className="w-5 h-5 text-text-secondary" />
            </a>
            <a href="#" className="p-2 glass rounded-lg hover:bg-white/10 transition-colors">
              <Instagram className="w-5 h-5 text-text-secondary" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
