import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "../utils/tokenStore.js";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

let refreshPromise = null;

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

function toApiError(error) {
  if (error instanceof ApiError) {
    return error;
  }

  if (error instanceof TypeError) {
    return new ApiError(
      `Cannot connect to backend server at ${API_BASE_URL}. Start the backend and try again.`,
      0,
      null
    );
  }

  return new ApiError(error.message || "Request failed", 0, null);
}

async function parseResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    throw new ApiError(
      data?.message || "Request failed",
      response.status,
      data
    );
  }

  return data;
}

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_BASE_URL}/auth/refresh-token`, {
      method: "POST",
      credentials: "include",
    })
      .then(parseResponse)
      .then((data) => {
        setAccessToken(data.accessToken);
        return data.accessToken;
      })
      .catch((error) => {
        clearAccessToken();
        throw toApiError(error);
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

export async function apiFetch(
  endpoint,
  { method = "GET", body, auth = true, retry = true, headers = {} } = {}
) {
  try {
    const token = getAccessToken();
    const requestHeaders = {
      ...headers,
    };

    if (body !== undefined) {
      requestHeaders["Content-Type"] = "application/json";
    }

    if (auth && token) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      credentials: "include",
      headers: requestHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (
      response.status === 401 &&
      auth &&
      retry &&
      endpoint !== "/auth/refresh-token"
    ) {
      const newAccessToken = await refreshAccessToken();

      return apiFetch(endpoint, {
        method,
        body,
        auth,
        retry: false,
        headers: {
          ...headers,
          Authorization: `Bearer ${newAccessToken}`,
        },
      });
    }

    return parseResponse(response);
  } catch (error) {
    throw toApiError(error);
  }
}
