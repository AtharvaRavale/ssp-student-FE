export const asArray = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.data)) return data.data;
  return [];
};

export const byId = (items = []) =>
  items.reduce((acc, item) => {
    if (item?.id != null) acc[String(item.id)] = item;
    return acc;
  }, {});
