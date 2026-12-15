function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat('es', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function DateLabel(props) {
  if (!props.value) {
    return null;
  }

  return <time dateTime={props.value}>{formatDate(props.value)}</time>;
}
