// En pruebas no se espera: los handlers responden de inmediato (FIRST: rápidas).
export function mockDelay(milliseconds) {
  return process.env.NODE_ENV === 'test' ? 0 : milliseconds;
}
