import { createImageUrlBuilder } from '@sanity/image-url'
import { client } from './sanity.js'

const builder = createImageUrlBuilder(client)

export function urlFor(source) {
	return builder.image(source).auto('format')
}
