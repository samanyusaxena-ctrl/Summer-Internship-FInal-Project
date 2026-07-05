const BASE_URL = "https://demohotelsapi.pythonanywhere.com";

/**
 * Fetches the full hotel list from the Demo Hotels API.
 * The API returns every record in one response ({ status, count, data }),
 * so pagination, sorting and filtering are handled client-side in useHotels.
 */
export async function fetchHotels() {
  const response = await fetch(`${BASE_URL}/hotels/`);

  if (!response.ok) {
    throw new Error(`Hotel API responded with status ${response.status}`);
  }

  const payload = await response.json();

  if (!Array.isArray(payload.data)) {
    throw new Error("Unexpected response shape from hotel API");
  }

  return payload.data.map(normalizeHotel);
}

function normalizeHotel(raw) {
  return {
    id: raw.id,
    name: raw.name,
    price: Number(raw.price),
    rating: Number(raw.rating),
    location: raw.location,
    description: raw.description,
    thumbnail: raw.thumbnail,
    photos: Array.isArray(raw.photos) ? raw.photos : [],
  };
}
