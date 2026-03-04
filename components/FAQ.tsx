import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

interface FaqItem {
  question: string;
  answer: string;
}

interface FAQProps {
  faqs: readonly FaqItem[];
  image: string;
}

export function FAQ({ faqs, image }: FAQProps) {
  return (
    <section id="faq" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Common Plumbing Questions"
            description="Quick answers for emergency response, pricing, and service coverage around Dundas and Sydney suburbs."
          />

          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card open:border-accent/40"
              >
                <summary className="cursor-pointer list-none pr-8 text-base font-semibold text-ink">
                  {faq.question}
                  <span className="float-right text-accent transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="sticky top-8 overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-glow">
            <Image
              src={image}
              alt="Plumbing tools arranged for service"
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-[500px] w-full rounded-2xl object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
