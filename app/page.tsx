import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import AppShowcaseSection from '@/components/AppShowcaseSection';
import IoTEcosystemSection from '@/components/IoTEcosystemSection';
import ProductsSection from '@/components/ProductsSection';
import CustomersSection from '@/components/CustomersSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <AppShowcaseSection />
      <IoTEcosystemSection />
      <ProductsSection />
      <CustomersSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
