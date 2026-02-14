import Hero from '@/components/home/Hero';
import FeaturedWork from '@/components/home/FeaturedWork';
import Services from '@/components/home/Services';
import ContactCta from '@/components/ContactCta';

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <FeaturedWork />
      <Services />
      <ContactCta />
    </div>
  );
}
