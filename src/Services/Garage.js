export const GetCars = async (card) => {
    const res = await fetch(`https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Garage`, {
        method: "GET",
        headers: {
            apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
            Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3"
        }
    })

    const data = await res.json()
    return data
}

export const SearchCars = async (q = "") => {
  let url =
    "https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Garage?select=*";

  if (q.trim() !== "") {
    url += `&name=ilike.*${q}*`;
  }

  const res = await fetch(url, {
    method: "GET",
    headers: {
      apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
      Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
    },
  });

  const data = await res.json();

  return data;
};