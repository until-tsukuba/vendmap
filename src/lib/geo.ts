import { writable, type Writable } from 'svelte/store';
import type { GeoJSONFeature } from './geojson';
import { VendingMachine } from './vendingMachine';
import * as maplibregl from 'maplibre-gl';

export const here: Writable<maplibregl.LngLat> = writable(new maplibregl.LngLat(140.1019, 36.107));

export const insertMarker = (
	map: maplibregl.Map,
	features: GeoJSONFeature[],
	el: HTMLDivElement
) => {
	features.forEach((obj) => {
		const vm = new VendingMachine(obj);
		el.setAttribute('class', 'marker');
		/*
        el.style.backgroundImage = `url(http://${window.location.host}${BottleImage})`;
        el.style.width = "36px";
        el.style.height = "36px"; */
		const popup = new maplibregl.Popup().setHTML(vm.generatePopupText());
		//let m = new Marker({element: el})
		new maplibregl.Marker().setLngLat(obj.geometry.coordinates).setPopup(popup).addTo(map);
	});
};
