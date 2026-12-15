import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';

export function ComingSoonPage(props) {
  return (
    <section className="flex flex-col gap-section">
      <PageTitle>{props.title}</PageTitle>
      <StatusMessage
        backLabel="Volver a Inicio"
        backTo="/"
        kind="empty"
        message="Esta sección estará disponible próximamente."
      />
    </section>
  );
}
