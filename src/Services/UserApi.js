export const UpdatePassword = async (id, password) => {
  const response = await fetch(
    `https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Users?id=eq.${id}`,
    {
      method: "PATCH",
      headers: {
        apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
        Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        password,
      }),
    }
  );

  return await response.json();
};

export const DeleteUser = async (id) => {
  await fetch(
    `https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Users?id=eq.${id}`,
    {
      method: "DELETE",
      headers: {
        apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
        Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
      },
    }
  );
};