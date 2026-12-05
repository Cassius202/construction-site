import { HomeContact } from "../components/home-contact";
import { HomeFaq } from "../components/home-faq";
import { HomeHero } from "../components/home-hero";
import { HomeProjects } from "../components/home-projects";
import { HomeSections } from "../components/home-sections";
import { HomeTeam } from "../components/home-team";
import { HomeTestimonial } from "../components/home-testimonial";
import { TrustedByTicker } from "../components/trusted-by-ticker";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <TrustedByTicker />
      <HomeSections />
      <HomeProjects />
      <HomeTeam />
      <HomeTestimonial />
      <HomeFaq />
      <HomeContact />
    </main>
  );
}
