const config = {
  title: 'DriveEasy Car Rental',
  tagline: 'Your Journey Starts Here',
  favicon: 'img/favicon.ico',
  url: 'https://your-domain.com',
  baseUrl: '/',
  organizationName: 'your-org',
  projectName: 'car-rental-landing',

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: 'services', // Change docs to services
        },
        blog: false, // Disable blog or customize for news
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.jpg',
    navbar: {
      title: 'DriveEasy',
      logo: {
        alt: 'DriveEasy Logo',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/', label: 'Home', position: 'left'},
        {
          label: 'Vehicles',
          position: 'left',
          items: [
            {label: 'Cars', to: '/cars'},
            {label: 'Motorcycles', to: '/motorcycles'},
            {label: 'Compare Vehicles', to: '/compare'},
          ],
        },
        {to: '/city-tours', label: 'City Tours', position: 'left'},
        {to: '/locations', label: 'Locations', position: 'left'},
        {to: '/about', label: 'About', position: 'left'},
        {to: '/contact', label: 'Contact', position: 'left'},
        {
          label: 'Book Now',
          to: '/booking',
          position: 'right',
          className: 'navbar-cta-button',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Vehicles',
          items: [
            {label: 'Economy Cars', to: '/cars?category=economy'},
            {label: 'Luxury Cars', to: '/cars?category=luxury'},
            {label: 'SUVs', to: '/cars?category=suv'},
            {label: 'Motorcycles', to: '/motorcycles'},
          ],
        },
        {
          title: 'Services',
          items: [
            {label: 'City Tours', to: '/city-tours'},
            {label: 'Long-term Rental', to: '/services/long-term'},
            {label: 'Corporate Rental', to: '/services/corporate'},
            {label: 'Airport Transfer', to: '/services/transfer'},
          ],
        },
        {
          title: 'Company',
          items: [
            {label: 'About Us', to: '/about'},
            {label: 'Contact', to: '/contact'},
            {label: 'Locations', to: '/locations'},
            {label: 'Careers', to: '/careers'},
          ],
        },
        {
          title: 'Support',
          items: [
            {label: 'FAQ', to: '/support/faq'},
            {label: 'Terms of Service', to: '/legal/terms'},
            {label: 'Privacy Policy', to: '/legal/privacy'},
            {label: 'Insurance Info', to: '/support/insurance'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} DriveEasy Car Rental. Built with Docusaurus.`,
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true, // Keep it light for business
    },
  },
};

module.exports = config;
