// Searching and sorting the field list. Runs in the visitor's browser.
export interface FieldFacts {
  name: string;
  city: string;
  state: string;
  ways: string[];
  rentals: boolean;
  groups: boolean;
  minimumAge: number;
  latitude: number;
  longitude: number;
}

export interface FieldFilters {
  text: string;
  way: string;
  rentals: boolean;
  groups: boolean;
  /** The youngest player's age, if given. */
  age?: number;
}

export function matches(field: FieldFacts, filters: FieldFilters): boolean {
  const words = filters.text.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const haystack = `${field.name} ${field.city} ${field.state}`.toLowerCase();
  return (
    words.every((word) => haystack.includes(word)) &&
    (!filters.way || field.ways.includes(filters.way)) &&
    (!filters.rentals || field.rentals) &&
    (!filters.groups || field.groups) &&
    (filters.age === undefined || field.minimumAge <= filters.age)
  );
}

/** Great-circle distance in miles. */
export function milesBetween(a: { latitude: number; longitude: number }, b: { latitude: number; longitude: number }): number {
  const rad = (degrees: number) => (degrees * Math.PI) / 180;
  const h =
    Math.sin(rad(b.latitude - a.latitude) / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(rad(b.longitude - a.longitude) / 2) ** 2;
  return 2 * 3958.8 * Math.asin(Math.sqrt(h));
}
