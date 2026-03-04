import Image from 'next/image';
import { Reveal } from '@/components/Reveal';

interface HeroProps {
  businessName: string;
  phone: string;
  heroImage: string;
}

const trustBadges = ['Licensed', 'Insured', 'Upfront Pricing', '5-Star Local Service'];
const trustBadgesLabel = 'Licensed • Insured • Upfront Pricing • 5-Star Local Service';

function toTel(phone: string): string {
  return `tel:${phone.replace(/\s+/g, '')}`;
}

export function Hero({ businessName, phone, heroImage }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-soft-radial">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-10 sm:px-8 lg:px-10 lg:pb-24 lg:pt-12">
        <header className="mb-14 flex items-center justify-between rounded-2xl border border-white/80 bg-white/80 px-5 py-4 shadow-card backdrop-blur">
          <p className="text-sm font-semibold text-ink">{businessName}</p>
          <a
            href={toTel(phone)}
            className="rounded-full border border-accent/20 bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-700"
          >
            Call {phone}
          </a>
        </header>

        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-accent">Local Dundas Plumber</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-[3.45rem]">
              Fast, Reliable Plumbing in Dundas and Across Sydney
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600">
              Emergency callouts, same-day help, clear pricing, and tidy workmanship from a trusted local team.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={toTel(phone)}
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Call Now ({phone})
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                Get a Quote
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                Book a Service
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 text-sm font-medium text-slate-700" aria-label="Trust badges">
              {trustBadges.map((badge) => (
                <li key={badge} className="rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
                  {badge}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate-500">{trustBadgesLabel}</p>
          </Reveal>

          <Reveal delay={140}>
            <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-3 shadow-glow">
              <Image
                src={heroImage}
                alt="Professional plumber working in a clean modern bathroom"
                width={1280}
                height={960}
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="h-[420px] w-full rounded-2xl object-cover sm:h-[520px]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
