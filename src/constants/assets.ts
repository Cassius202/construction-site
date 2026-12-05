import { Home01Icon } from "@animateicons/react/huge";
import { BriefcaseIcon, Building2Icon, FolderOpenIcon, WrenchIcon } from "@animateicons/react/lucide";
import desktopHero from '../../public/images/hero_desktop.webp';
import logo from '../../public/icons/logo.svg';
import logoOrange from '../../public/icons/logo_orange.svg';

export const navlinks = [
  { icon: Home01Icon, label: "Home", href: "/" },
  { icon: Building2Icon, label: "About", href: "/about" },
  { icon: WrenchIcon, label: "Services", href: "/services" },
  { icon: FolderOpenIcon, label: "Projects", href: "/projects" },
  { icon: BriefcaseIcon, label: "Careers", href: "/careers" },
];

export const assets = {
  trustedByLogos: [391, 402, 410, 414, 426, 428, 430, 432, 435].map(
    (id) => `/trusted_by_logos/logoipsum-${id}.svg`,
  ),
  logos: {
    default: logo,
    orange: logoOrange,
  },
  heroImage: {
    desktop: {
      src: desktopHero,
      alt: "Image of a man working in a construction site",
      isDark: true,
    },
    mobile: { //smaller than sm
      src: "https://images.unsplash.com/photo-1535732759880-bbd5c7265e3f?w=1000&auto=format&fit=crop&q=85&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: "Image of a man working in a construction site",
      isDark: false
    },
  },
}

export const testimonialPoster =
  "https://wxdieotsovdxhygqqbdp.supabase.co/storage/v1/object/public/template_images/testimonials/Cinematic%20outdoor%20portrait%20restoration-compressed.webp";
