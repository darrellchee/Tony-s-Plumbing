import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

interface WhyChooseUsProps {
  image: string;
}

const points = [
  'Rapid response',
  'Clear communication',
  'Neat, respectful work',
  'Upfront quotes',
  'Workmanship warranty'
];

export function WhyChooseUs({ image }: WhyChooseUsProps) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Reliable Plumbing Backed by Local Experience"
            description="Tony’s Plumbing NSW is known across Dundas and Parramatta districts for practical advice, dependable timing, and work that lasts."
          />
          <ul className="mt-8 space-y-3" aria-label="Why choose Tony's Plumbing NSW">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                  ✓
                </span>
                <span className="font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={140}>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-glow">
            <Image
              src={image}
              alt="Plumber carefully checking modern plumbing fittings"
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="h-[420px] w-full rounded-2xl object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
