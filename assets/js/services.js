/* ==========================================================================
   Asi Digital — Central Service & Package Catalog (Single Source of Truth)
   Strict Pricing: Never altered, rounded, or fabricated.
   ========================================================================== */
(function (global) {
  'use strict';

  var WHATSAPP_NUMBER = '923463008804';
  var WHATSAPP_DISPLAY = '+92 346 3008804';
  var SITE_DOMAIN = 'https://asidigital.online';

  var SERVICES = [
    {
      id: 'citation-building',
      name: 'Citation Building',
      slug: 'citation-building',
      path: 'services/citation-building/',
      image: 'assets/images/services/citation-building.webp',
      shortDesc: 'Consistent NAP listings across established business directories to strengthen local search relevance.',
      startingPrice: 5,
      packages: [
        {
          id: 'cit-30',
          serviceId: 'citation-building',
          serviceName: 'Citation Building',
          label: '30 Citations',
          price: 5,
          featured: false,
          note: 'Starter local presence package',
          features: [
            '30 manual business directory listings',
            'Consistent Name, Address, Phone (NAP)',
            'Spreadsheet delivery report with live links',
            'One-time payment, no recurring lock-in'
          ]
        },
        {
          id: 'cit-100',
          serviceId: 'citation-building',
          serviceName: 'Citation Building',
          label: '100 Citations',
          price: 15,
          featured: true,
          note: 'Popular choice for local businesses',
          features: [
            '100 manual business directory submissions',
            'Consistent NAP and business description',
            'Duplicate-check awareness on submission',
            'Detailed completion spreadsheet'
          ]
        },
        {
          id: 'cit-150',
          serviceId: 'citation-building',
          serviceName: 'Citation Building',
          label: '150 Citations',
          price: 20,
          featured: false,
          note: 'Expanded city and niche coverage',
          features: [
            '150 business directory listings',
            'Consistent NAP formatting throughout',
            'Category-aligned directory selection',
            'Full submission report included'
          ]
        },
        {
          id: 'cit-200',
          serviceId: 'citation-building',
          serviceName: 'Citation Building',
          label: '200 Citations',
          price: 25,
          featured: false,
          note: 'Strong regional footprint',
          features: [
            '200 directory listings with clean profiles',
            'Includes website URL and hours when supported',
            'Organized tracking spreadsheet',
            'Built for sustained local SEO foundation'
          ]
        },
        {
          id: 'cit-350',
          serviceId: 'citation-building',
          serviceName: 'Citation Building',
          label: '350 Citations',
          price: 40,
          featured: false,
          note: 'Comprehensive multi-directory rollout',
          features: [
            '350 local and general directory listings',
            'Full NAP consistency across submissions',
            'Prioritized mix of accessible directories',
            'Complete delivery report with credentials where applicable'
          ]
        }
      ]
    },
    {
      id: 'entity-stacking',
      name: 'Google Entity Stacking',
      slug: 'entity-stacking',
      path: 'services/entity-stacking/',
      image: 'assets/images/services/entity-stacking.webp',
      shortDesc: 'Interlinked branded properties that reinforce your business identity and digital footprint.',
      startingPrice: 50,
      packages: [
        {
          id: 'entity-30',
          serviceId: 'entity-stacking',
          serviceName: 'Google Entity Stacking',
          label: '30 Properties',
          price: 50,
          featured: true,
          note: 'Complete branded property network',
          features: [
            '30 interlinked branded entity properties',
            'Unified brand name, description, and links',
            'Structured connection pointing back to your main site',
            'Organized summary sheet with property URLs'
          ]
        }
      ]
    },
    {
      id: 'google-maps-pins',
      name: 'Google Maps Pins',
      slug: 'google-maps-pins',
      path: 'services/google-maps-pins/',
      image: 'assets/images/services/google-maps-pins.webp',
      shortDesc: 'Large-scale geo-referenced map pins and map backlinks built around your target service radius.',
      startingPrice: 15,
      packages: [
        {
          id: 'maps-10000',
          serviceId: 'google-maps-pins',
          serviceName: 'Google Maps Pins / Map Backlinks',
          label: '10,000 Pins',
          price: 15,
          featured: true,
          note: 'Geo-targeted local visibility support',
          features: [
            '10,000 map pins centered around target coordinates',
            'Business details and keyword relevance applied',
            'Embed-ready map reference provided',
            'Structured completion report'
          ]
        }
      ]
    },
    {
      id: 'web-2-backlinks',
      name: 'Web 2.0 Backlinks',
      slug: 'web-2-backlinks',
      path: 'services/web-2-backlinks/',
      image: 'assets/images/services/web-2-backlinks.webp',
      shortDesc: 'Contextual article placements across Web 2.0 publishing platforms to diversify your link profile.',
      startingPrice: 20,
      packages: [
        {
          id: 'web2-100',
          serviceId: 'web-2-backlinks',
          serviceName: 'Web 2.0 Backlinks',
          label: '100 Backlinks',
          price: 20,
          featured: true,
          note: 'Diversified contextual link package',
          features: [
            '100 Web 2.0 backlink placements',
            'Relevant niche context and anchor text mix',
            'Natural distribution pointing to your target URLs',
            'Excel / spreadsheet link report delivered'
          ]
        }
      ]
    },
    {
      id: 'social-bookmarking',
      name: 'Social Bookmarking',
      slug: 'social-bookmarking',
      path: 'services/social-bookmarking/',
      image: 'assets/images/services/social-bookmarking.webp',
      shortDesc: 'Curated submissions across social bookmarking platforms to support discovery and indexing signals.',
      startingPrice: 20,
      packages: [
        {
          id: 'sb-100',
          serviceId: 'social-bookmarking',
          serviceName: 'Social Bookmarking',
          label: '100 Bookmarks',
          price: 20,
          featured: true,
          note: 'Broad off-page discovery boost',
          features: [
            '100 social bookmarking submissions',
            'Clean titles, descriptions, and topic tags',
            'Balanced link submission cadence',
            'Verified submission log included'
          ]
        }
      ]
    },
    {
      id: 'website-development',
      name: 'Website Development',
      slug: 'website-development',
      path: 'services/website-development/',
      image: 'assets/images/services/website-development.webp',
      shortDesc: 'Fast, responsive, mobile-ready business websites built with clean architecture and modern UI.',
      startingPrice: 50,
      packages: [
        {
          id: 'web-1p',
          serviceId: 'website-development',
          serviceName: 'Website Development',
          label: '1 Page Normal Website',
          price: 50,
          featured: false,
          note: 'Focused landing page or starter site',
          features: [
            '1 professionally designed responsive page',
            'Mobile-friendly layout across devices',
            'Contact links and clear call-to-action sections',
            'Clean HTML/CSS structure ready for hosting'
          ]
        },
        {
          id: 'web-5p',
          serviceId: 'website-development',
          serviceName: 'Website Development',
          label: '5 Pages Website',
          price: 100,
          featured: true,
          note: 'Complete small business website',
          features: [
            '5 tailored pages (Home, About, Services, etc.)',
            'Responsive navigation and modern visual identity',
            'Basic on-page SEO metadata and headings',
            'Optimized speed and clean file structure'
          ]
        },
        {
          id: 'web-8-15p',
          serviceId: 'website-development',
          serviceName: 'Website Development',
          label: '8–15 Pages Website',
          price: 200,
          featured: false,
          note: 'Full multi-service agency or company site',
          features: [
            '8 to 15 structured pages built around your brand',
            'Dedicated service, FAQ, and article layouts',
            'Comprehensive on-page SEO structure',
            'Cross-browser testing and mobile polish'
          ]
        }
      ]
    },
    {
      id: 'google-business-profile',
      name: 'Google Business Profile',
      slug: 'google-business-profile',
      path: 'services/google-business-profile/',
      image: 'assets/images/services/google-business-profile.webp',
      shortDesc: 'Structured profile setup and verification guidance aligned strictly with Google policies.',
      startingPrice: 100,
      packages: [
        {
          id: 'gbp-setup',
          serviceId: 'google-business-profile',
          serviceName: 'Google Business Profile Creation and Verification',
          label: 'Creation and Verification Assistance',
          price: 100,
          featured: true,
          note: 'Outcome subject to Google eligibility and policies',
          features: [
            'Profile creation and category configuration',
            'Business description, hours, and service areas',
            'Guidance through Google verification steps',
            'No guaranteed approval — governed by Google policies'
          ]
        }
      ]
    }
  ];

  var PACKAGES_BY_ID = {};
  SERVICES.forEach(function (service) {
    service.packages.forEach(function (pkg) {
      PACKAGES_BY_ID[pkg.id] = pkg;
    });
  });

  function formatUSD(amount) {
    var num = Number(amount) || 0;
    return '$' + (num % 1 === 0 ? num.toFixed(0) : num.toFixed(2));
  }

  function buildWhatsAppUrl(message) {
    var base = 'https://wa.me/' + WHATSAPP_NUMBER;
    if (!message) return base;
    return base + '?text=' + encodeURIComponent(message);
  }

  function getPackageById(id) {
    return PACKAGES_BY_ID[id] || null;
  }

  function getServiceById(id) {
    for (var i = 0; i < SERVICES.length; i++) {
      if (SERVICES[i].id === id) return SERVICES[i];
    }
    return null;
  }

  function getAllPackages() {
    var list = [];
    SERVICES.forEach(function (s) {
      s.packages.forEach(function (p) {
        list.push(p);
      });
    });
    return list;
  }

  global.ASI_CONFIG = {
    brandName: 'Asi Digital',
    domain: SITE_DOMAIN,
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappDisplay: WHATSAPP_DISPLAY,
    whatsappUrl: 'https://wa.me/' + WHATSAPP_NUMBER
  };

  global.ASI_SERVICES = {
    list: SERVICES,
    getServiceById: getServiceById,
    getPackageById: getPackageById,
    getAllPackages: getAllPackages,
    formatUSD: formatUSD,
    buildWhatsAppUrl: buildWhatsAppUrl
  };
})(window);
