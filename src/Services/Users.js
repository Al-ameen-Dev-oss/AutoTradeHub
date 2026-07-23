export const CreateUser = async (newUsers) => {
    const res = await fetch(`https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
            Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
            Prefer: "return=representation"
        },
        body: JSON.stringify(newUsers)
    })
    const data = await res.json()

    if (!res.ok) {
        if (data.message == "duplicate key value violates unique constraint \"Users_username_key\"") {
            throw new Error("user already exist")
            return
        }
        throw new Error(data.message)
        return
    }

    return data[0]

}

export const LoginUser = async (loginForm) => {
    const res = await fetch(
        `https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Users?username=eq.${loginForm.username}&password=eq.${loginForm.password}`,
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

    if (data.length === 0) {
        throw new Error("Incorrect username or password.");
    }

    return data[0];
};

export const GetUser = async (id) => {
    const res = await fetch(
        `https://jwzfhqbgfstkrowqvthi.co/rest/v1/Users?id=eq.${id}`,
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

    return data[0];
};

export const UpdateUser = async (id, updatedUser) => {

    const res = await fetch(
        `https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Users?id=eq.${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                apikey: "sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
                Authorization: "Bearer sb_publishable_4gKIvKVKcqT9Tl1gbN2vHA_BpEHn6-3",
                Prefer: "return=representation",
            },
            body: JSON.stringify(updatedUser),
        }
    );

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message);
    }

    return data[0];
};

export const GetUserById = async (id) => {
    const res = await fetch(
        `https://jwzfhqbgfstkrowqvthi.supabase.co/rest/v1/Users?id=eq.${id}`,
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

    return data[0];
};