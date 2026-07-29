import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const ACCESS_TOKEN_KEYS = [
  "mc_access",
  "accessToken",
  "access",
  "token",
  "authToken",
];
const REFRESH_TOKEN_KEYS = ["mc_refresh", "refreshToken", "refresh"];
const USER_KEY = "mc_user";
const TERMS_KEY = "mc_terms";
const AUTH_EVENT = "ssp_student_auth_changed";

const refreshClient = axios.create({ baseURL: API_BASE_URL });

export const publicApi = axios.create({ baseURL: API_BASE_URL });

const axiosInstance = axios.create({ baseURL: API_BASE_URL });

let isRefreshing = false;
let refreshQueue = [];

export const emitAuthChanged = () => {
  window.dispatchEvent(new Event(AUTH_EVENT));
};

const readFirst = (keys) => {
  for (const key of keys) {
    const value = localStorage.getItem(key);
    if (value) return value;
  }
  return "";
};

const writeAll = (keys, value) => {
  keys.forEach((key) => localStorage.setItem(key, value));
};

export const getStoredAccessToken = () => readFirst(ACCESS_TOKEN_KEYS);
export const getStoredRefreshToken = () => readFirst(REFRESH_TOKEN_KEYS);

export const getStoredTerms = () => {
  try {
    return JSON.parse(localStorage.getItem(TERMS_KEY) || "null") || {};
  } catch (_error) {
    return {};
  }
};

const tokenFrom = (data, names) => {
  for (const name of names) {
    if (data?.[name]) return data[name];
    if (data?.tokens?.[name]) return data.tokens[name];
  }
  return "";
};

const userFrom = (data) => {
  const user = data?.user || data?.student || data?.profile || data?.account;
  if (user) return user;

  const email = data?.email || data?.username;
  if (email)
    return {
      email,
      username: email,
      name: data?.name || data?.full_name || "Student",
    };

  return null;
};

export const saveStudentAuth = (data = {}) => {
  const access = tokenFrom(data, ["access", "access_token", "token"]);
  const refresh = tokenFrom(data, ["refresh", "refresh_token"]);
  const user = userFrom(data);

  if (access) writeAll(ACCESS_TOKEN_KEYS, access);
  if (refresh) writeAll(REFRESH_TOKEN_KEYS, refresh);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));

  // IMPORTANT:
  // Login API returns:
  // {
  //   terms: {
  //     accepted_terms_condition_ids: [6],
  //     accepted_terms_by_ui_page: {
  //       enrollment_page: [6]
  //     }
  //   }
  // }
  //
  // Store this so TermsConsentBox can hide already accepted terms.
  if (data?.terms) {
    localStorage.setItem(TERMS_KEY, JSON.stringify(data.terms));
  }

  emitAuthChanged();
};

export const clearStudentAuth = (notify = true, redirect = false) => {
  [...ACCESS_TOKEN_KEYS, ...REFRESH_TOKEN_KEYS, USER_KEY, TERMS_KEY].forEach(
    (key) => localStorage.removeItem(key),
  );

  if (notify) emitAuthChanged();

  if (redirect && window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
};

export const getStoredStudent = () => {
  try {
    const user = JSON.parse(localStorage.getItem(USER_KEY) || "null");
    return getStoredAccessToken() && user ? user : null;
  } catch (_error) {
    return null;
  }
};

const flushRefreshQueue = (error, token = "") => {
  refreshQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve(token);
  });
  refreshQueue = [];
};

const shouldSkipRefresh = (config = {}) => {
  const url = String(config.url || "");
  return (
    config._retry ||
    url.includes("/api/auth/login/") ||
    url.includes("/api/auth/token/refresh/") ||
    url.includes("/api/auth/students/register/")
  );
};

axiosInstance.interceptors.request.use(
  (config) => {
    const access = getStoredAccessToken();
    if (access) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${access}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config || {};
    const status = error.response?.status;

    if (status !== 401 || shouldSkipRefresh(originalRequest)) {
      return Promise.reject(error);
    }

    const refresh = getStoredRefreshToken();
    if (!refresh) {
      clearStudentAuth(true, true);
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        refreshQueue.push({ resolve, reject });
      }).then((newToken) => {
        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axiosInstance(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const { data } = await refreshClient.post("/api/auth/token/refresh/", {
        refresh,
      });
      const newAccess = tokenFrom(data, ["access", "access_token", "token"]);

      if (!newAccess) {
        throw new Error("Refresh response did not include a new access token.");
      }

      writeAll(ACCESS_TOKEN_KEYS, newAccess);
      axiosInstance.defaults.headers.common.Authorization = `Bearer ${newAccess}`;
      flushRefreshQueue(null, newAccess);

      originalRequest.headers = originalRequest.headers || {};
      originalRequest.headers.Authorization = `Bearer ${newAccess}`;
      emitAuthChanged();

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      flushRefreshQueue(refreshError, "");
      clearStudentAuth(true, true);
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

export default axiosInstance;
