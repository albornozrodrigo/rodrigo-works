import { ArrowRightIcon, MailIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Animation } from '../../../../components/animation';
import { Card } from '../../../../components/card';
import { SectionTitle } from '../../../../components/section-title';
import { SERVICES, type Service } from '../../../../data/services';

const ServicePanel = ({ service }: { service: Service }) => (
  <Card>
    <div className="grid items-center gap-10 p-2 md:grid-cols-[minmax(0,1fr)_auto] lg:gap-14 lg:p-6">
      <div className="min-w-0">
        <h3>
          <img
            src={service.logo.src}
            width={service.logo.width}
            height={service.logo.height}
            alt={service.name}
            className="h-8 w-auto"
          />
        </h3>
        <p className="mt-6 text-2xl leading-snug font-bold">
          {service.tagline}
        </p>
        <p className="mt-4 leading-relaxed">{service.summary}</p>

        <dl className="mt-6 space-y-3">
          {service.includes.map(({ title, body }) => (
            <div key={title} className="sm:flex sm:gap-4">
              <dt className="text-secondary shrink-0 font-semibold sm:w-24">
                {title}
              </dt>
              <dd className="leading-relaxed">{body}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 flex flex-wrap gap-3">
          <Link to={service.to} className="btn btn-primary">
            Conhecer o {service.name}
            <ArrowRightIcon className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={service.mailto}
            className="btn btn-outline hover:btn-secondary"
          >
            <MailIcon className="size-4" aria-hidden="true" />
            Falar comigo
          </a>
        </p>
      </div>

      <img
        src={service.image.src}
        width={service.image.width}
        height={service.image.height}
        alt={service.image.alt}
        loading="lazy"
        decoding="async"
        className="mx-auto h-auto w-full max-w-[300px] rounded-xl md:w-[260px] lg:w-[300px]"
      />
    </div>
  </Card>
);

export const Services = () => (
  <section id="services" className="flex items-center py-20">
    <div className="container mx-auto max-w-5xl px-6">
      <SectionTitle title="Serviços" />

      <div className="grid gap-8">
        {SERVICES.map(service => (
          <Animation key={service.slug} y={50} once={true}>
            <ServicePanel service={service} />
          </Animation>
        ))}
      </div>
    </div>
  </section>
);
