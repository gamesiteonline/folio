import { About } from "@/components/portfolio/about";
import { Contact } from "@/components/portfolio/contact";
import { SiteFooter } from "@/components/portfolio/footer";
import { SiteHeader } from "@/components/portfolio/header";
import { Hero } from "@/components/portfolio/hero";
import { Skills } from "@/components/portfolio/skills";
import { Work } from "@/components/portfolio/work";

export function PortfolioPage() {
  return (
    <div id="top">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <About />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
