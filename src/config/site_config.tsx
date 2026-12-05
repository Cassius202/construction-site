/**
 * Client-facing site configuration.
 *
 * Duplicate this file (or replace the values below) when adapting the
 * template for a new client. Keep application logic and database settings
 * outside this file.
 */

export type SiteNavItem = {
  label: string;
  href: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  image: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  url: string;
  locale: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: SiteNavItem;
    secondaryCta: SiteNavItem;
  };
  services: ServiceItem[];
  projects: { title: string; location: string; href: string; image: string }[];
  faqs: { question: string; answer: string }[];
  team: { name: string; role: string; responsibility: string }[];
  footer: {
    tagline: string;
    linkGroups: { label: string; links: SiteNavItem[] }[];
    legalLinks: SiteNavItem[];
  };
  social: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
  };
  theme: {
    primaryColor: string;
    accentColor: string;
  };
};

export const siteConfig: SiteConfig = {
  name: "Caesar Constructions",
  shortName: "Caesar",
  description:
    "A Port Harcourt construction company delivering considered spaces, dependable builds, and lasting value.",
  url: "https://caesarconstructions.example",
  locale: "en-NG",
  contact: {
    email: "hello@caesarconstructions.example",
    phone: "+234 803 555 0148",
    address: "Trans Amadi Industrial Layout, Port Harcourt, Rivers State",
  },
  hero: {
    eyebrow: "Built in Port Harcourt",
    title: "We build Nigeria's next chapter.",
    description:
      "From first sketch to final handover, Caesar delivers thoughtful construction with clear communication at every stage.",
    primaryCta: { label: "Start a project", href: "/contact" },
    secondaryCta: { label: "View our work", href: "/projects" },
  },
  services: [
    {
      title: "Residential construction",
      image: "https://images.unsplash.com/photo-1760067537265-dc9f11824eda?fit=crop&w=900&h=550&q=75&auto=format",
      description: "Comfortable, durable homes shaped around how you live.",
    },
    {
      title: "Commercial projects",
      image: "https://images.unsplash.com/photo-1775738089037-95865e7d754f?fit=crop&w=900&h=550&q=75&auto=format",
      description: "Practical spaces designed to support your team and business.",
    },
    {
      title: "Renovation and fit-out",
      image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?fit=crop&w=900&h=550&q=75&auto=format",
      description: "Careful upgrades that give existing spaces a new life.",
    },
  ],
  footer: {
    tagline: "Built with character. Made to last.",
    linkGroups: [
      {
        label: "Capabilities",
        links: [
          { label: "Residential construction", href: "/services/residential" },
          { label: "Commercial construction", href: "/services/commercial" },
          { label: "Renovation and fit-out", href: "/services/renovation" },
        ],
      },
      {
        label: "Explore Caesar",
        links: [
          { label: "About", href: "/about" },
          { label: "Projects", href: "/projects" },
          { label: "Journal", href: "/journal" },
          { label: "Careers", href: "/careers" },
          { label: "Blog", href: "/blog" },
        ],
      },
    ],
    legalLinks: [
      { label: "Terms and conditions", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  projects: [
    {
      title: "Shopping mall construction",
      location: "Port Harcourt, Rivers State",
      href: "/projects/port-harcourt-mall",
      image: "https://images.unsplash.com/photo-1756691086342-318d5273673c",
    },
    {
      title: "Residential development",
      location: "Lekki, Lagos State",
      href: "/projects/lekki-residences",
      image: "https://images.unsplash.com/photo-1760067537265-dc9f11824eda",
    },
    {
      title: "Commercial office development",
      location: "Wuse, Abuja",
      href: "/projects/wuse-office-development",
      image: "https://images.unsplash.com/photo-1775738089037-95865e7d754f",
    },
    {
      title: "Distribution warehouse",
      location: "Trans Amadi, Port Harcourt",
      href: "/projects/trans-amadi-warehouse",
      image: "https://images.unsplash.com/photo-1714627798569-b3e36d409c4b",
    },
    {
      title: "Hotel lobby fit-out",
      location: "Uyo, Akwa Ibom State",
      href: "/projects/uyo-hotel-fit-out",
      image: "https://images.unsplash.com/photo-1763560705345-5aed55f99c8f",
    },
    {
      title: "Residential refurbishment",
      location: "GRA, Port Harcourt",
      href: "/projects/gra-refurbishment",
      image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15",
    },
  ],
  team: [
    { name: "Tamuno Briggs", role: "Project Director", responsibility: "Project planning and client communication" },
    { name: "Adaeze Okafor", role: "Site Engineer", responsibility: "Site coordination and quality checks" },
    { name: "Ibiwari George", role: "Site Safety Lead", responsibility: "Site inductions and safety inspections" },
    { name: "Chinedu Eze", role: "Quantity Surveyor", responsibility: "Cost estimates and budget tracking" },
  ],
  faqs: [
    {
      question: "What kinds of projects does Caesar Constructions take on?",
      answer: "We build homes and commercial spaces and take on renovations and fit-outs for existing properties.",
    },
    {
      question: "Do you work outside Port Harcourt?",
      answer: "We’re based in Trans Amadi, Port Harcourt. Share your site location when you enquire so we can confirm whether we can take on the project.",
    },
    {
      question: "What do I need to request a quote?",
      answer: "Start with the site location, a short description of the work, and your target start date. If you have drawings or a budget range, share those too.",
    },
    {
      question: "Can you work with my architect’s drawings?",
      answer: "Yes. We can review your drawings with your design team to clarify the scope and flag practical questions before work begins.",
    },
    {
      question: "How long will my project take?",
      answer: "The timeline depends on the scope, site conditions, approvals, and material lead times. Once we review the project, we can discuss a schedule and key milestones.",
    },
  ],
  social: {
    instagram: "https://instagram.com/caesarconstructions",
    facebook: "https://facebook.com/caesarconstructions",
    linkedin: "https://linkedin.com/company/caesar-constructions",
  },
  theme: {
    primaryColor: "#1f2937",
    accentColor: "#d97706",
  },
};

export default siteConfig;
