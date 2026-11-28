/** Two-letter monogram for an artist without a photo. */
export const initials = (name: string) =>
  name
    .replace(/^(dr|yo yo)\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
