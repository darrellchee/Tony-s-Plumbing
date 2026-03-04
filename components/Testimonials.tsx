import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

interface Testimonial {
  name: string;
  suburb: string;
  review: string;
  image: string;
}

interface TestimonialsProps {
  testimonials: readonly Testimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
      <Reveal>
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by Local Families and Businesses"
          description="Real feedback from customers in Dundas and surrounding suburbs."
          align="center"
        />
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((item, index) => (
          <Reveal key={`${item.name}-${item.suburb}`} delay={index * 80}>
            <figure className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="mb-4 flex items-center gap-4">
                <Image
                  src={item.image}
                  alt={`${item.name} from ${item.suburb}`}
                  width={56}
                  height={56}
                  sizes="56px"
                  className="h-14 w-14 rounded-full object-cover"
                />
                <figcaption>
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.suburb}</p>
                </figcaption>
              </div>
              <p className="mb-4 flex gap-1 text-amber-400" aria-label="5 star review">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </p>
              <blockquote className="text-sm leading-relaxed text-slate-600">“{item.review}”</blockquote>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
