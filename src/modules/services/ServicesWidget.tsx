export interface ServiceItem {
  id: string;
  name: string;
  description?: string;
  category?: string;
}

export interface ServicesConfig {
  title?: string;
  services: ServiceItem[];
}

const defaults: ServicesConfig = {
  title: 'Unsere Leistungen',
  services: [],
};

export default function ServicesWidget({ config }: { config: ServicesConfig }) {
  const c = { ...defaults, ...config };

  if (c.services.length === 0) {
    return <div className="na-services na-services--empty">Keine Leistungen konfiguriert.</div>;
  }

  return (
    <div className="na-services">
      {c.title && <h3 className="na-services__title">{c.title}</h3>}
      <div className="na-services__grid">
        {c.services.map((service) => (
          <div key={service.id} className="na-services__card">
            <div className="na-services__card-header">
              <h4 className="na-services__name">{service.name}</h4>
              {service.category && (
                <span className="na-services__category">{service.category}</span>
              )}
            </div>
            {service.description && (
              <p className="na-services__desc">{service.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
