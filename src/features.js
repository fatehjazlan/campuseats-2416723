export function toggleFavourite(favourites, itemId) {
  return favourites.includes(itemId)
    ? favourites.filter((id) => id !== itemId)
    : [...favourites, itemId];
}
