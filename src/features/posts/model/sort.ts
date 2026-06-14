export const orderPostIds = (
  allIds: number[],
  favouriteIds: number[],
): number[] => {
  const favouriteSet = new Set(favouriteIds);
  const allSet = new Set(allIds);

  const favouritesInOrder = favouriteIds.filter(id => allSet.has(id));
  const rest = allIds.filter(id => !favouriteSet.has(id));

  return [...favouritesInOrder, ...rest];
};
