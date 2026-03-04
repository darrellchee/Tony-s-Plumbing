import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

interface ServiceAreasMapProps {
  serviceAreas: readonly string[];
  googleMapsLink: string;
}

function buildEmbedUrl(googleMapsLink: string): string {
  const preciseMatch = googleMapsLink.match(/!3d(-?\d+(\.\d+)?)!4d(-?\d+(\.\d+)?)/);
  if (preciseMatch) {
    const lat = preciseMatch[1];
    const lng = preciseMatch[3];
    return `https://www.google.com/maps?ll=${lat},${lng}&z=14&t=m&output=embed`;
  }

  const fallbackMatch = googleMapsLink.match(/@(-?\d+(\.\d+)?),(-?\d+(\.\d+)?)/);
  if (fallbackMatch) {
    const lat = fallbackMatch[1];
    const lng = fallbackMatch[3];
    return `https://www.google.com/maps?ll=${lat},${lng}&z=14&t=m&output=embed`;
  }

  return "https://www.google.com/maps?output=embed&q=Tony's%20Plumbing%20NSW%2C%20Dundas%20NSW";
}

export function ServiceAreasMap({ serviceAreas, googleMapsLink }: ServiceAreasMapProps) {
  const embedUrl = buildEmbedUrl(googleMapsLink);

  return (
    <section id="areas" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:px-8 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Service Areas"
            title="Areas We Cover"
            description="Based in Dundas, we service surrounding suburbs and greater Sydney."
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
              >
                {area}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-glow">
            <iframe
              src={embedUrl}
              title="Tony's Plumbing NSW service area map"
              className="h-[360px] w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="mt-4 flex flex-wrap gap-3 px-1 pb-1">
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Open in Google Maps
              </a>
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
              >
                Get Directions
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
