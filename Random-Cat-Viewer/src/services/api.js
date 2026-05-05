const BASE_URL = "https://api.freeapi.app/api/v1";

export const fetchCat = async (signal) => {
  const res = await fetch(`${BASE_URL}/public/cats/cat/random`, {
    signal,
  });

  if (!res.ok) {
    throw new Error("Failed to fetch cat");
  }

  const data = await res.json();
  console.log("CAT API:", data);
  return data.data;
};