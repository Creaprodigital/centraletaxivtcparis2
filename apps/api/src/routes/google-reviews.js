// Fetches real Google reviews for Centrale Taxi VTC Paris via the Google
// Places API. Requires GOOGLE_PLACES_API_KEY in apps/api/.env.
// Google Maps renders reviews with JS, so they cannot be scraped from the
// page HTML — the Places API is the only reliable source.

const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY;

// Business identity used to resolve the place_id via Find Place from Text.
const PLACE_QUERY =
  'Centrale Taxi VTC Paris, 1 Av. des Champs-Élysées, 75008 Paris, France';

export default async (req, res) => {
  if (!GOOGLE_PLACES_API_KEY) {
    // Return empty result gracefully so the frontend can show its fallback UI
    return res.json({ name: null, rating: null, total: null, url: null, reviews: [] });
  }

  // 1. Resolve the place_id from the business name + address.
  const findUrl =
    `https://maps.googleapis.com/maps/api/place/findplacefromtext/json` +
    `?input=${encodeURIComponent(PLACE_QUERY)}` +
    `&inputtype=textquery&fields=place_id&key=${GOOGLE_PLACES_API_KEY}`;

  const findRes = await fetch(findUrl);
  if (!findRes.ok) {
    throw new Error(
      `google findplace failed: ${findRes.status} ${findRes.statusText}`,
    );
  }
  const findData = await findRes.json();
  const placeId = findData?.candidates?.[0]?.place_id;
  if (!placeId) {
    throw new Error(
      `google findplace returned no place_id: ${JSON.stringify(findData)}`,
    );
  }

  // 2. Fetch place details including the most recent reviews.
  const detailsUrl =
    `https://maps.googleapis.com/maps/api/place/details/json` +
    `?place_id=${placeId}` +
    `&fields=name,rating,user_ratings_total,reviews,url` +
    `&language=fr&reviews_sort=newest&key=${GOOGLE_PLACES_API_KEY}`;

  const detailsRes = await fetch(detailsUrl);
  if (!detailsRes.ok) {
    throw new Error(
      `google placedetails failed: ${detailsRes.status} ${detailsRes.statusText}`,
    );
  }
  const detailsData = await detailsRes.json();
  const result = detailsData?.result || {};

  const reviews = (result.reviews || []).map((r) => ({
    author: r.author_name,
    rating: r.rating,
    text: r.text,
    time: r.time, // unix seconds
    relativeTime: r.relative_time_description,
    profilePhoto: r.profile_photo_url,
  }));

  res.json({
    name: result.name,
    rating: result.rating,
    total: result.user_ratings_total,
    url: result.url,
    reviews,
  });
};
