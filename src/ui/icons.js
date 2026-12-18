export function BookIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

export function UsersIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function UserIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function BooksStackIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      viewBox="0 0 96 84"
      fill="currentColor"
    >
      {/* Book 3 — base */}
      <rect x="4" y="68" width="88" height="13" rx="3" opacity="0.40" />
      <rect x="4" y="68" width="11" height="13" rx="3" opacity="0.25" />
      {/* Book 2 — middle */}
      <rect x="9" y="52" width="74" height="13" rx="3" opacity="0.60" />
      <rect x="9" y="52" width="11" height="13" rx="3" opacity="0.38" />
      {/* Book 1 — top */}
      <rect x="14" y="36" width="62" height="13" rx="3" opacity="0.82" />
      <rect x="14" y="36" width="11" height="13" rx="3" opacity="0.55" />
      {/* Open book above the stack */}
      <path d="M20 30 C25 18 36 13 45 15 L45 28 Z" opacity="0.52" />
      <path d="M75 30 C70 18 59 13 45 15 L45 28 Z" opacity="0.38" />
      <path d="M45 15 L45 28" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.45" />
      {/* Book pages hint on the open book */}
      <path d="M28 23 C32 17 38 15 45 16" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.30" />
      <path d="M62 23 C58 17 52 15 45 16" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.22" />
    </svg>
  );
}
