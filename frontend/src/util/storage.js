const KEY = "tm_auth";

export const getAuth = () => {
  const raw = localStorage.getItem(KEY);
    if (!raw) return null; 
    try {
        return JSON.parse(raw);
    } catch (e) {
        console.error("Failed to parse auth data from localStorage", e);
        return null;
    }
}

export const setAuth = (auth) => {
    localStorage.setItem(KEY, JSON.stringify(auth));
};

export const clearAuth = () => {
    localStorage.removeItem(KEY);
}