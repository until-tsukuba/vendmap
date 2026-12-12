import type { PageServerLoad } from './$types';
import vm from '$lib/assets/vm.json';

type PointCollection = GeoJSON.FeatureCollection<GeoJSON.Point>;

export const load = (async (): Promise<PointCollection> => {
	return vm as PointCollection;
}) satisfies PageServerLoad;
