import { getPublications } from '#lib/utils/sanity.js';
import { getPublicationsEditors } from '#lib/utils/sanity.js';
import { error } from '@sveltejs/kit';

export async function load({ url }) {
	const editors = await getPublicationsEditors();
	const editor = url.searchParams.get('editor');
	const publications = await getPublications(editor);

	if (editors && publications) {
		return {
			editors,
      publications,
		};
	}
  throw error(404, 'Not found');
}
