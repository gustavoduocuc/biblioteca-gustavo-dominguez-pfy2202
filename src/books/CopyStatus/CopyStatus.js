export function CopyStatus(props) {
  const copies = props.copies;
  const borrowedRatio = copies.total === 0 ? 0 : (copies.borrowed / copies.total) * 100;
  const label = `Copias: ${copies.borrowed} prestadas, ${copies.available} disponibles de ${copies.total}`;

  return (
    <div className="flex flex-col gap-1">
      <p className="text-sm text-text">
        Prestadas {copies.borrowed} · Disponibles {copies.available}
      </p>
      <div
        role="img"
        aria-label={label}
        className="h-2 w-full overflow-hidden rounded-pill bg-accent-soft"
      >
        <div className="h-full bg-accent" style={{ width: `${borrowedRatio}%` }} />
      </div>
    </div>
  );
}
