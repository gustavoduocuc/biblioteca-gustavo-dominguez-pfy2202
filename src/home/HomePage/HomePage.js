import { Link } from 'react-router';
import { Card } from '../../ui/Card/Card';
import { focusRingClass } from '../../ui/focusRing';
import { BookIcon, UsersIcon } from '../../ui/icons';
import { PageTitle } from '../../ui/PageTitle/PageTitle';

const sections = [
  {
    name: 'Libros',
    to: '/libros',
    description: 'El catálogo por género, con las copias prestadas y disponibles de cada título.',
    Icon: BookIcon,
  },
  {
    name: 'Usuarios',
    to: '/usuarios',
    description: 'Quién tiene libros prestados, con las fechas de préstamo y de devolución.',
    Icon: UsersIcon,
  },
];

const sectionLinkClass = `flex h-full min-h-11 flex-col gap-2 p-5 transition-colors duration-200 hover:border-accent ${focusRingClass}`;

export function HomePage() {
  return (
    <section className="flex flex-col gap-section">
      <div className="flex max-w-reading flex-col items-start gap-3">
        <PageTitle>Lecturas para Todos</PageTitle>
        <p className="text-base leading-relaxed text-muted">
          Consulta los libros que cada persona tiene prestados y explora el catálogo por género.
        </p>
      </div>
      <ul aria-label="Secciones" className="grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
        {sections.map(function renderSection(section) {
          const SectionIcon = section.Icon;
          return (
            <li key={section.name}>
              <Card className="h-full">
                <Link className={sectionLinkClass} to={section.to}>
                  <span className="mb-1 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <SectionIcon className="h-5 w-5" />
                  </span>
                  <h2 className="font-serif text-lg font-bold">{section.name}</h2>
                  <p className="text-sm leading-relaxed text-muted">{section.description}</p>
                </Link>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
