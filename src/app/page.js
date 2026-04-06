import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import WeeklyMenu from '@/components/WeeklyMenu';
import Features from '@/components/Features';
import MealsSection from '@/components/MealsSection';
import Packages from '@/components/Packages';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <WeeklyMenu />
      <Features />
      <MealsSection />
      <Packages />
      <Reviews />
      <Footer />
    </main>
  );
}
