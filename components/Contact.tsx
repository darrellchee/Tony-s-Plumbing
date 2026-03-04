'use client';

import Image from 'next/image';
import { FormEvent, useState } from 'react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

interface Service {
  title: string;
}

interface ContactProps {
  phone: string;
  address: string;
  services: readonly Service[];
  image: string;
}

interface ContactFormValues {
  name: string;
  phone: string;
  suburb: string;
  service: string;
  message: string;
}

const initialValues: ContactFormValues = {
  name: '',
  phone: '',
  suburb: '',
  service: '',
  message: ''
};

function toTel(phone: string): string {
  return `tel:${phone.replace(/\s+/g, '')}`;
}

export function Contact({ phone, address, services, image }: ContactProps) {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function validate(currentValues: ContactFormValues) {
    const nextErrors: Partial<Record<keyof ContactFormValues, string>> = {};

    if (!currentValues.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!currentValues.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (!/^\+?[\d\s()-]{8,}$/.test(currentValues.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!currentValues.suburb.trim()) nextErrors.suburb = 'Please add your suburb.';
    if (!currentValues.service.trim()) nextErrors.service = 'Please select a service.';
    if (!currentValues.message.trim() || currentValues.message.trim().length < 12) {
      nextErrors.message = 'Please include at least 12 characters so we can help quickly.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitted(true);
    setValues(initialValues);
  }

  return (
    <section id="contact" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Request a Quote or Book a Service"
            description="Speak directly with a local Dundas plumber for emergency work, same-day support, or scheduled plumbing jobs."
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-card sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Call Now</p>
              <a href={toTel(phone)} className="mt-2 block text-3xl font-bold text-ink sm:text-4xl">
                {phone}
              </a>
              <p className="mt-4 text-sm text-slate-600">{address}</p>
              <p className="mt-4 text-sm text-slate-600">
                Prefer to talk now?{' '}
                <a href={toTel(phone)} className="font-semibold text-accent hover:underline">
                  Call Tony.
                </a>
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Name
                  <input
                    type="text"
                    name="name"
                    value={values.name}
                    onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-accent"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name ? (
                    <span id="name-error" className="mt-1 block text-xs text-red-600">
                      {errors.name}
                    </span>
                  ) : null}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Phone
                  <input
                    type="tel"
                    name="phone"
                    value={values.phone}
                    onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-accent"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone ? (
                    <span id="phone-error" className="mt-1 block text-xs text-red-600">
                      {errors.phone}
                    </span>
                  ) : null}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Suburb
                  <input
                    type="text"
                    name="suburb"
                    value={values.suburb}
                    onChange={(e) => setValues((prev) => ({ ...prev, suburb: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-accent"
                    aria-invalid={Boolean(errors.suburb)}
                    aria-describedby={errors.suburb ? 'suburb-error' : undefined}
                  />
                  {errors.suburb ? (
                    <span id="suburb-error" className="mt-1 block text-xs text-red-600">
                      {errors.suburb}
                    </span>
                  ) : null}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Service
                  <select
                    name="service"
                    value={values.service}
                    onChange={(e) => setValues((prev) => ({ ...prev, service: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-accent"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <span id="service-error" className="mt-1 block text-xs text-red-600">
                      {errors.service}
                    </span>
                  ) : null}
                </label>
              </div>

              <label className="mt-4 block text-sm font-medium text-slate-700">
                Message
                <textarea
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-accent"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message ? (
                  <span id="message-error" className="mt-1 block text-xs text-red-600">
                    {errors.message}
                  </span>
                ) : null}
              </label>

              <button
                type="submit"
                className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Send Request
              </button>

              {isSubmitted ? (
                <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  Thanks, your request has been received. Tony’s Plumbing NSW will contact you shortly.
                </p>
              ) : null}
            </form>
          </Reveal>

          <Reveal delay={120}>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-glow">
              <Image
                src={image}
                alt="Plumber taking details for a service booking"
                width={1200}
                height={900}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-full min-h-[560px] w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
