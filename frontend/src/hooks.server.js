const CRAWLER_FILES = ['/robots.txt', '/sitemap.xml', '/llms.txt']

/**
 * Preload only fonts, js and css. CDN caching: served from Vercel's edge for 5 minutes, then refreshed in the background
 * (stale for up to a day), so repeat hits and crawlers never reach the server or Sanity. Cached: HTML pages, the page
 * data loaded on in-site navigation (__data.json: SvelteKit marks it private, but no load reads cookies) and the files
 * crawlers read. Only successful GETs that set no cookie.
 * @type {import('@sveltejs/kit/hooks').Handle}
 */
export async function handle({ event, resolve }) {
	const response = await resolve(event, { preload: ({ type }) => type === 'font' || type === 'js' || type === 'css' })
	const isHtml = response.headers.get('content-type')?.startsWith('text/html') && !response.headers.has('cache-control')
	const cacheable =
		event.request.method === 'GET' &&
		response.status === 200 &&
		!response.headers.has('set-cookie') &&
		(isHtml || event.isDataRequest || CRAWLER_FILES.includes(event.url.pathname))
	if (cacheable) response.headers.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400')
	return response
}
