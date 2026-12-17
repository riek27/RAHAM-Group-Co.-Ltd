export const siteDefaults: any = {
  site: {
    name: 'Raham Group Co. Ltd',
    shortName: 'RAHAM',
    tagline: 'Building South Sudan’s Future',
    logo: '',
    favicon: '/favicon.ico',
    contactEmail: 'info@rahamgroup.com',
    phone: '+211 900 000 000',
    address: 'Juba, South Sudan',
  },
  header: {
    brandName: 'RAHAM',
    brandTagline: 'Group Co. Ltd',
    ctaText: 'Contact Us',
    ctaLink: '/contact',
    topBarPhone: '+211 900 000 000',
    topBarEmail: 'info@rahamgroup.com',
    topBarAddress: 'Juba, South Sudan',
    nav: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Leadership', href: '/leadership' },
      {
        label: 'Subsidiaries',
        href: '/subsidiaries',
        groups: [
          {
            heading: 'Our Companies',
            headingColor: 'text-primary',
            items: [
              { label: 'Ayiikos Engineering', href: '/subsidiaries/ayiikos-engineering', icon: 'fas fa-drafting-compass' },
              { label: 'Hiba General Trading', href: '/subsidiaries/hiba-general-trading', icon: 'fas fa-store' },
              { label: 'Mocha Enterprises', href: '/subsidiaries/mocha-enterprises', icon: 'fas fa-briefcase' },
              { label: 'Rabbai Agro', href: '/subsidiaries/rabbai-agro', icon: 'fas fa-seedling' },
              { label: 'Alubol Mining', href: '/subsidiaries/alubol-mining', icon: 'fas fa-gem' },
            ],
          },
        ],
      },
      { label: 'Services', href: '/services' },
      { label: 'Projects', href: '/projects' },
      { label: 'News', href: '/news' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  footer: {
    aboutText: 'Raham Group Co. Ltd is a diversified South Sudanese holding company delivering engineering, trading, agriculture, mining, and enterprise solutions.',
    contacts: [
      { label: 'Visit Us', value: 'Juba, South Sudan', icon: 'fas fa-map-marker-alt' },
      { label: 'Call Us', value: '+211 900 000 000', href: 'tel:+211900000000', icon: 'fas fa-phone' },
      { label: 'Email', value: 'info@rahamgroup.com', href: 'mailto:info@rahamgroup.com', icon: 'fas fa-envelope' },
    ],
    columns: [
      {
        title: 'Company',
        links: [
          { label: 'Home', href: '/' },
          { label: 'About Us', href: '/about' },
          { label: 'Leadership', href: '/leadership' },
          { label: 'News', href: '/news' },
          { label: 'Contact', href: '/contact' },
        ],
      },
      {
        title: 'Subsidiaries',
        links: [
          { label: 'Ayiikos Engineering', href: '/subsidiaries/ayiikos-engineering' },
          { label: 'Hiba General Trading', href: '/subsidiaries/hiba-general-trading' },
          { label: 'Mocha Enterprises', href: '/subsidiaries/mocha-enterprises' },
          { label: 'Rabbai Agro', href: '/subsidiaries/rabbai-agro' },
          { label: 'Alubol Mining', href: '/subsidiaries/alubol-mining' },
        ],
      },
      {
        title: 'Explore',
        links: [
          { label: 'Services', href: '/services' },
          { label: 'Projects', href: '/projects' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'fab fa-facebook-f', label: 'Facebook', url: '#' },
      { icon: 'fab fa-linkedin-in', label: 'LinkedIn', url: '#' },
      { icon: 'fab fa-x-twitter', label: 'X', url: '#' },
    ],
    copyrightText: 'Raham Group Co. Ltd. All rights reserved.',
    legalLinks: [
      { label: 'Privacy Policy', href: '/' },
      { label: 'Terms of Use', href: '/' },
    ],
    legalText: 'Raham Group Co. Ltd · Juba, South Sudan',
  },
};