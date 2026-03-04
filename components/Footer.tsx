import Image from 'next/image';

interface FooterProps {
  businessName: string;
  phone: string;
  address: string;
  email: string;
  serviceAreas: readonly string[];
  image: string;
}

function toTel(phone: string): string {
  return `tel:${phone.replace(/\s+/g, '')}`;
}

export function Footer({ businessName, phone, address, email, serviceAreas, image }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-[#f3f5f7]">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xl font-semibold text-ink">{businessName}</p>
            <p className="mt-3 text-sm text-slate-600">Reliable local plumbing for Dundas, Parramatta district suburbs, and greater Sydney.</p>
            <div className="mt-5 space-y-1 text-sm text-slate-700">
              <p>
                Phone: <a href={toTel(phone)} className="font-medium text-accent hover:underline">{phone}</a>
              </p>
              <p>Address: {address}</p>
              <p>
                Email:{' '}
                <a href={`mailto:${email}`} className="font-medium text-accent hover:underline">
                  {email}
                </a>
              </p>
            </div>
            <p className="mt-5 text-xs text-slate-500">Service area note: {serviceAreas.slice(0, 6).join(', ')} and surrounding Sydney suburbs.</p>

            <div className="mt-5 flex gap-3 text-sm">
              <a href="#" className="rounded-full border border-slate-300 px-4 py-2 text-slate-600 transition hover:border-accent hover:text-accent">
                Facebook
              </a>
              <a href="#" className="rounded-full border border-slate-300 px-4 py-2 text-slate-600 transition hover:border-accent hover:text-accent">
                Instagram
              </a>
              <a href="#" className="rounded-full border border-slate-300 px-4 py-2 text-slate-600 transition hover:border-accent hover:text-accent">
                Google Business
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-card">
            <Image
              src={image}
              alt="Plumbing service vehicle and equipment"
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 28vw"
              className="h-52 w-full rounded-xl object-cover"
            />
            <p className="mt-3 text-sm text-slate-600">
              Fast response plumbing support for emergency and same-day service requests.
            </p>
          </div>
        </div>

        <p className="mt-10 border-t border-slate-200 pt-5 text-xs text-slate-500">
          © {new Date().getFullYear()} {businessName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
