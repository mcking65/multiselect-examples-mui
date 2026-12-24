export function getAppUrl(example) {
  return `${import.meta.env.BASE_URL}${
    example ? `?example=${encodeURIComponent(example)}` : ''
  }`
}
