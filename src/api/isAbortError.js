// Por nombre y no con instanceof: el AbortError puede venir de otro contexto (p. ej. el fetch de Node en pruebas).
export function isAbortError(error) {
  return Boolean(error) && error.name === 'AbortError';
}
