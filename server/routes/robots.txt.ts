export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'text/plain')
  return `User-agent: *
Allow: /

Sitemap: https://kingsley.softviewghana.com/sitemap.xml
`
})
