const buildHeaders = (headers = {}) => {
  const token = localStorage.getItem("jccr_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers
  };
};

async function request(path, { method = "GET", body, headers } = {}) {
  const base = typeof process !== "undefined" && process.env && process.env.REACT_APP_API_BASE ? process.env.REACT_APP_API_BASE.replace(/\/$/, "") : "";
  const url = path.startsWith("http") || path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;

  const response = await fetch(url, {
    method,
    headers: buildHeaders(headers),
    body: body === undefined ? undefined : JSON.stringify(body)
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await response.json().catch(() => null) : await response.text();

  if (!response.ok) {
    const error = new Error(typeof data === "string" && data ? data : `Request failed with status ${response.status}`);
    error.response = { status: response.status, data };
    throw error;
  }

  return { data, status: response.status };
}

const api = {
  get: (path, options) => request(path, { ...(options || {}), method: "GET" }),
  post: (path, body, options) => request(path, { ...(options || {}), method: "POST", body })
};

export default api;
