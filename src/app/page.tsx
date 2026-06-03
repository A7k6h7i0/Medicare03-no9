import { Preloader } from "@/components/layout/Preloader";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSlider } from "@/components/home/HeroSlider";
import { IconBoxes } from "@/components/home/IconBoxes";
import { BookingSection } from "@/components/home/BookingSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WorkingHours } from "@/components/home/WorkingHours";
import { AboutSection } from "@/components/home/AboutSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { CountersSection } from "@/components/home/CountersSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TeamSection } from "@/components/home/TeamSection";
import { BlogSection } from "@/components/home/BlogSection";
import { ContactSection } from "@/components/home/ContactSection";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

export default function Home() {
  return (
    <>
      <Preloader />
      <TopBar />
      <Header />
      <main className="w-full min-w-0">
        <HeroSlider />
        <IconBoxes />
        <BookingSection />
        <ServicesSection />
        <WorkingHours />
        <AboutSection />
        <FeaturesSection />
        <CountersSection />
        <TestimonialsSection />
        <TeamSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
