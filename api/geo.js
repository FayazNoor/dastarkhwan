// Vercel passes the visitor's city and country with each request; we keep only those, never the IP.
export function GET(request) {
  const h = request.headers
  return Response.json({
    city: decodeURIComponent(h.get('x-vercel-ip-city') || ''),
    country: h.get('x-vercel-ip-country') || '',
  })
}
