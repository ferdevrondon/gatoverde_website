import BenefitsSection from '@/components/BenefitsSection';
import ContactSection from '@/components/ContactSection';
import HeroSection from '@/components/HeroSection';
import MassageSection from '@/components/MassageSection';
import ProductsSection from '@/components/ProductsSection';
import TopMenu from '@/components/TopMenu';

export default function Home() {
  return (
    <div className='min-h-screen flex flex-col'>
      <TopMenu />

      <main className='flex-1'>
        <HeroSection />
        <MassageSection />
        <ProductsSection />
        <BenefitsSection />
        <ContactSection />
      </main>
    </div>
  );
}
