import { Card } from '../../ui/Card/Card';
import { PageTitle } from '../../ui/PageTitle/PageTitle';

const upcomingSections = [
  {
    name: 'Libros',
    description: 'El catálogo por género, con las copias prestadas y disponibles de cada título.',
  },
  {
    name: 'Usuarios',
    description: 'Quién tiene libros prestados, con las fechas de préstamo y de devolución.',
  },
];

export function HomePage() {
  return (
    <section className="flex flex-col gap-section">
      <div className="flex max-w-reading flex-col items-start gap-3">
        <PageTitle>Lecturas para Todos</PageTitle>
        <p className="text-base leading-relaxed text-muted">
          Consulta los libros que cada persona tiene prestados y explora el catálogo por género.
        </p>
      </div>
      <ul aria-label="Secciones próximas" className="grid list-none gap-4 p-0 sm:grid-cols-2">
        {upcomingSections.map(function renderSection(section) {
          return (
            <li key={section.name}>
              <Card as="div" className="flex h-full flex-col gap-1 p-4">
                <h2 className="font-serif text-lg font-bold">{section.name}</h2>
                <p className="text-sm leading-relaxed text-muted">{section.description}</p>
                <p className="text-sm font-semibold text-accent">Próximamente</p>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
