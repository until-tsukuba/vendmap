import { derived, writable } from 'svelte/store';
import type { FilterSpecification } from 'maplibre-gl';

export const isDarkmode = writable(false);
export const vendingFilter = writable<FilterSpecification | null>(null);
export const filter = derived(vendingFilter, ($vendingFilter) => $vendingFilter);
