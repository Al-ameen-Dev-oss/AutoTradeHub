export const CreateBooking = async (booking) => {
  const res = await fetch(
    "https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Bookings",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
        Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
        Prefer: "return=representation",
      },
      body: JSON.stringify(booking),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }

  return data[0];
};

export const GetBookingsByUser = async (userId) => {
  const res = await fetch(
    `https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Bookings?user_id=eq.${userId}&select=*`,
    {
      method: "GET",
      headers: {
        apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
        Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }

  return data;
};

export const GetBookingsWithCars = async (userId) => {
  const res = await fetch(
    `https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Bookings?user_id=eq.${userId}&select=*,Garage(*)`,
    {
      headers: {
        apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
        Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message);
  }

  return data;
};

export const DeleteBooking = async (id) => {
  const res = await fetch(
    `https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Bookings?id=eq.${id}`,
    {
      method: "DELETE",
      headers: {
        apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
        Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to delete booking.");
  }
};