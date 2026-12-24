export function getAppUrl(example, baseUrl = import.meta.env.BASE_URL) {
  return `${baseUrl}${
    example ? `?example=${encodeURIComponent(example)}` : ''
  }`
}
