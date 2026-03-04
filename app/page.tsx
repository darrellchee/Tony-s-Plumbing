import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import { Gallery } from '@/components/Gallery';
import { Hero } from '@/components/Hero';
import { ServiceAreasMap } from '@/components/ServiceAreasMap';
import { Services } from '@/components/Services';
import { Testimonials } from '@/components/Testimonials';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import {
  aboutImage,
  address,
  businessName,
  contactImage,
  email,
  faqImage,
  faqs,
  footerImage,
  galleryImages,
  googleMapsLink,
  heroImage,
  phone,
  serviceAreas,
  services,
  testimonials,
  whyChooseImage
} from '@/data/siteData';

export default function HomePage() {
  return (
    <>
      <main>
        <Hero businessName={businessName} phone={phone} heroImage={heroImage} />
        <Services services={services} />
        <WhyChooseUs image={whyChooseImage} />
        <Testimonials testimonials={testimonials} />
        <Gallery images={galleryImages} />
        <About businessName={businessName} image={aboutImage} />
        <ServiceAreasMap serviceAreas={serviceAreas} googleMapsLink={googleMapsLink} />
        <FAQ faqs={faqs} image={faqImage} />
        <Contact phone={phone} address={address} services={services} image={contactImage} />
      </main>
      <Footer
        businessName={businessName}
        phone={phone}
        address={address}
        email={email}
        serviceAreas={serviceAreas}
        image={footerImage}
      />
    </>
  );
}
