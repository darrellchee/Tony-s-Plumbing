import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

interface AboutProps {
  businessName: string;
  image: string;
}

export function About({ businessName, image }: AboutProps) {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
      <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-glow">
            <Image
              src={image}
              alt="Local plumber working with care and precision"
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 44vw"
              className="h-[420px] w-full rounded-2xl object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading
            eyebrow="About"
            title="Local, Straightforward Plumbing You Can Rely On"
            description={`${businessName} is proudly based in Dundas and services homes and businesses across Sydney. We focus on fast response times, clear communication, and quality workmanship without overcomplicating the job.`}
          />
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            From emergency repairs to scheduled maintenance, every call is handled with practical advice and respect for your property. We turn up on time, keep work areas tidy, and deliver plumbing solutions built to last.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
