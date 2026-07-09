import { Header } from "@/app/components/header"
import { Hero } from "@/app/components/hero"
import { AboutMe } from "@/app/components/about-me"
import { WorkGrid } from "@/app/components/work-grid"
import { TechMarquee } from "@/app/components/tech-marquee"
import { Footer } from "@/app/components/footer"
import { WebProjects } from "@/app/components/web-projects"
import { Particles } from "@/app/components/shared/particles"
import { SectionDivider } from "@/app/components/shared/section-divider"
import { HomeClientWrapper } from "@/app/components/home-client-wrapper"

export default function Home() {
  return (
    <HomeClientWrapper>
      <Header />
      {/* Hero with editorial running-head */}
      <Hero />

      <SectionDivider variant="glow" />
      <AboutMe />
      <SectionDivider />
      <WorkGrid />
      <SectionDivider variant="glow" />
      <TechMarquee />
      <SectionDivider />
      <WebProjects />
      <SectionDivider variant="glow" />
      <Footer />
    </HomeClientWrapper>
  )
}
