const apiBaseUrl = (
    import.meta.env.VITE_API_BASE_URL ||
    `${window.location.protocol}//${window.location.hostname}:3000`
).replace(/\/+$/, "");

const request = async (path, { method = "GET", body } = {}) => {
    let response;

    try {
        response = await fetch(`${apiBaseUrl}/api/auth/${path}`, {
            method,
            credentials: "include",
            headers: body === undefined ? undefined : { "Content-Type": "application/json" },
            body: body === undefined ? undefined : JSON.stringify(body)
        });
    } catch {
        throw new Error("Unable to reach the authentication server. Please try again.");
    }

    let data;
    try {
        data = await response.json();
    } catch {
        throw new Error(
            response.ok
                ? "The authentication server returned an invalid response."
                : `Request failed with status ${response.status}.`
        );
    }

    if (!response.ok) {
        const error = new Error(data.message || `Request failed with status ${response.status}.`);
        error.status = response.status;
        throw error;
    }

    return data;
};

export const register = (user) => request("register", { method: "POST", body: user });
export const login = (credentials) => request("login", { method: "POST", body: credentials });
export const getCurrentUser = () => request("me");
export const logout = () => request("logout", { method: "POST" });
