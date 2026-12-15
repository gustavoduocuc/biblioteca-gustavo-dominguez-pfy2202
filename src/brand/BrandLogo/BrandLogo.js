export function BrandLogo(props) {
  const size = props.size ?? 28;

  return (
    <svg
      aria-hidden={props.title ? undefined : true}
      role={props.title ? 'img' : undefined}
      aria-label={props.title}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {props.title ? <title>{props.title}</title> : null}
      <path
        d="M6 7.5C6 6.67 6.67 6 7.5 6H14v18H8.2C7 24 6 23 6 21.8V7.5Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M26 7.5C26 6.67 25.33 6 24.5 6H18v18h5.8C25 24 26 23 26 21.8V7.5Z"
        fill="currentColor"
        opacity="0.7"
      />
      <path d="M15 6h2v18h-2V6Z" fill="currentColor" />
    </svg>
  );
}
