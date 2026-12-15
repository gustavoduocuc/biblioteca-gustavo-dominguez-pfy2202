import { formatDate } from '../../domain/formatDate';

export function DateLabel(props) {
  if (!props.value) {
    return null;
  }

  return <time dateTime={props.value}>{formatDate(props.value)}</time>;
}
