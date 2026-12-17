// lib/settings-defaults.ts
export type NavLink = { label: string; href: string };
export type SubsidiaryLink = { label: string; letter: string; href: string; email: string };
export type SocialLink = { platform: string; href: string };
export type FooterOffice = { city: string; flag: string; address: string; phones: string[] };

export type SiteSettings = {
  brand: {
    name: string;
    nameAccent: string;
    shortName: string;
    suffix: string;
    tagline: string;
    description: string;
    logo: string;
    logoDark: string;
    logoAlt: string;
    chips: string[];
    profileLabel: string;
    profileEmail: string;
    profileSubject: string;
  };
  topbar: { phone: string; email: string; locations: string };
  nav: { links: NavLink[]; ctaLabel: string; ctaHref: string };
  subsidiaries: { items: SubsidiaryLink[] };
  socials: { items: SocialLink[] };
  footer: {
    quickLinks: NavLink[];
    legalLinks: NavLink[];
    bottomLinks: NavLink[];
    offices: FooterOffice[];
    email: string;
    hours: string;
    directionsLabel: string;
    directionsQuery: string;
    copyright: string;
    watermark: string;
  };
};

export const DEFAULT_SETTINGS: SiteSettings = {
  brand: {
    name: 'RAHAM Group',
    nameAccent: 'Co. Ltd',
    shortName: 'RAHAM',
    suffix: 'Group Co. Ltd',
    tagline: 'Building Tomorrow, Together',
    description:
      'A diversified African holding group with operations across South Sudan and East Africa, through five specialized companies.',
    logo: '',
    logoDark: '',
    logoAlt: 'RAHAM Group Co. Ltd logo',
    chips: ['5 Companies', '5 Sectors', '3 Countries'],
    profileLabel: 'Request Company Profile',
    profileEmail: 'info@rahamgroupcoltd.com',
    profileSubject: 'Company Profile Request',
  },
  topbar: {
    phone: '+211 927 027 056',
    email: 'info@rahamgroupcoltd.com',
    locations: 'Juba · Kigali · Nairobi',
  },
  nav: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Subsidiaries', href: '#subsidiaries' },
      { label: 'Services', href: '/services' },
      { label: 'Projects', href: '/projects' },
      { label: 'News', href: '/news' },
      { label: 'Contact', href: '/contact' },
    ],
    ctaLabel: 'Partner With Us',
    ctaHref: '/contact',
  },
  subsidiaries: {
    items: [
      { label: 'Ayiikos Engineering', letter: 'A', href: '/subsidiaries/ayiikos-engineering', email: 'info-ayiikos@rahamgroupcoltd.com' },
      { label: 'Hiba General Trading', letter: 'H', href: '/subsidiaries/hiba-general-trading', email: 'info-hiba@rahamgroupcoltd.com' },
      { label: 'Mocha Enterprises', letter: 'M', href: '/subsidiaries/mocha-enterprises', email: 'info-mocha@rahamgroupcoltd.com' },
      { label: 'Rabbai Agro', letter: 'R', href: '/subsidiaries/rabbai-agro', email: 'info-rabbai@rahamgroupcoltd.com' },
      { label: 'Alubol Mining', letter: 'A', href: '/subsidiaries/alubol-mining', email: 'info-alubol@rahamgroupcoltd.com' },
    ],
  },
  socials: {
    items: [
      { platform: 'linkedin', href: '#' },
      { platform: 'facebook', href: '#' },
      { platform: 'x', href: '#' },
      { platform: 'youtube', href: '#' },
    ],
  },
  footer: {
    quickLinks: [
      { label: 'Home', href: '/#home' },
      { label: 'About Us', href: '/#about' },
      { label: 'Leadership', href: '/#leadership' },
      { label: 'Subsidiaries', href: '/#subsidiaries' },
      { label: 'Services', href: '/#services' },
      { label: 'Projects', href: '/#projects' },
      { label: 'Contact Us', href: '/#contact' },
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
    bottomLinks: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Cookies', href: '/cookies' },
    ],
    offices: [
      { city: 'Juba, Head Office', flag: '🇸🇸', address: 'City Mall, Juba, South Sudan', phones: ['+211 927 027 056', '+211 988 111 520'] },
      { city: 'Kigali', flag: '🇷🇼', address: '', phones: ['+250 791 514 671'] },
      { city: 'Nairobi', flag: '🇰🇪', address: '', phones: ['+254 726 127 29'] },
    ],
    email: 'info@rahamgroupcoltd.com',
    hours: 'Mon to Fri: 8:00 to 17:00 · Sat: 9:00 to 13:00',
    directionsLabel: 'Get Directions to HQ',
    directionsQuery: 'City Mall, Juba, South Sudan',
    copyright: 'RAHAM Group Co. Ltd. All rights reserved.',
    watermark: 'RAHAM',
  },
};