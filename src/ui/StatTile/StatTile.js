// Va dentro de un <dl>: el contenedor <div> agrupa el término y su valor.
export function StatTile(props) {
  return (
    <div className="flex flex-col gap-1 rounded-card border bg-surface p-3 shadow-card">
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{props.label}</dt>
      <dd className="text-base font-semibold text-text">{props.value}</dd>
    </div>
  );
}
