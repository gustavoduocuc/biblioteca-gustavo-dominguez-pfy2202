export function isValidIsbn13(isbn) {
  if (typeof isbn !== 'string' || !/^\d{13}$/.test(isbn)) {
    return false;
  }

  let sum = 0;
  for (let index = 0; index < 12; index += 1) {
    const digit = Number(isbn[index]);
    const weight = index % 2 === 0 ? 1 : 3;
    sum += digit * weight;
  }

  const checkDigit = (10 - (sum % 10)) % 10;
  return checkDigit === Number(isbn[12]);
}
