export default defineEventHandler((event) => {
  const routes = ['/', '/about', '/work', '/engineering', '/experience', '/contact', '/work/q-pos']
  const base = 'https://kingsley.softviewghana.com'
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url><loc>${base}${route}</loc></url>`).join('\n')}
</urlset>`
  setHeader(event, 'Content-Type', 'application/xml')
  return xml
})
