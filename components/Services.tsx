import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

interface Service {
  title: string;
  description: string;
  icon: string;
  image: string;
}

interface ServicesProps {
  services: readonly Service[];
}

function ServiceIcon({ type }: { type: string }) {
  if (type === 'bolt') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
      </svg>
    );
  }
  if (type === 'drain') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="7" width="18" height="10" rx="2" />
        <path d="M7 11h10M7 14h10" />
      </svg>
    );
  }
  if (type === 'droplet') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2c3 4 6 7 6 11a6 6 0 1 1-12 0c0-4 3-7 6-11Z" />
      </svg>
    );
  }
  if (type === 'flame') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2c2 3 4 5 4 8a4 4 0 1 1-8 0c0-3 2-5 4-8Z" />
        <path d="M12 10c2 2 3 3 3 5a3 3 0 1 1-6 0c0-2 1-3 3-5Z" />
      </svg>
    );
  }
  if (type === 'wrench') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M15 4a4 4 0 0 0-5 5L4 15a2 2 0 0 0 3 3l6-6a4 4 0 0 0 5-5l-3 3-2-2 2-4Z" />
      </svg>
    );
  }
  if (type === 'home') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3 5 6v6c0 5 3.5 7.8 7 9 3.5-1.2 7-4 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
      <Reveal>
        <SectionHeading
          eyebrow="Services"
          title="Complete Plumbing Services for Homes and Local Businesses"
          description="From urgent callouts to planned upgrades, every job is handled with clear communication and tidy delivery."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 80}>
            <article className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-glow">
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={900}
                  height={650}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accentLight text-accent">
                  <ServiceIcon type={service.icon} />
                </div>
                <h3 className="text-xl font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
