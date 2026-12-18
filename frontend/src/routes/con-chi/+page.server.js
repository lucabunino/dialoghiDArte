import { getPeople } from '#lib/utils/sanity.js';
import { error } from '@sveltejs/kit';

export async function load({ url }) {
	const people = await getPeople();

	if (people) {
		return {
      people,
		};
	}
  throw error(404, 'Not found');
}
