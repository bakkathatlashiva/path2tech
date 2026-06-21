// Standard API Client for the self-hosted Express backend.
// Replaces the legacy base44Client proxy helper.

const API_BASE = import.meta.env.VITE_API_BASE || "";

async function apiFetch(path, opts = {}) {
  const url = `${API_BASE}/api${path}`;
  const init = Object.assign(
    {
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    },
    opts,
  );
  if (init.body && typeof init.body !== "string") {
    init.body = JSON.stringify(init.body);
  }
  const res = await fetch(url, init);
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || `Request failed: ${res.status}`);
  }
  try {
    return await res.json();
  } catch (e) {
    return null;
  }
}

export const api = {
  auth: {
    me: () => apiFetch("/auth/me", { method: "GET" }),
    logout: (redirectUrl) =>
      apiFetch("/auth/logout", {
        method: "POST",
        body: { redirect: redirectUrl },
      }),
    redirectToLogin: (redirectUrl) => {
      window.location.href = `/login?redirect=${encodeURIComponent(redirectUrl || window.location.href)}`;
    },
    updateMe: (updates) =>
      apiFetch("/auth/update-me", {
        method: "POST",
        body: updates,
      }),
  },
  entities: new Proxy(
    {},
    {
      get(_, entityName) {
        return {
          filter: (query) =>
            apiFetch(`/entities/${entityName}/filter`, {
              method: "POST",
              body: query,
            }),
          list: (query = {}) =>
            apiFetch(`/entities/${entityName}/filter`, {
              method: "POST",
              body: typeof query === "object" ? query : {},
            }),
          create: (obj) =>
            apiFetch(`/entities/${entityName}/create`, {
              method: "POST",
              body: obj,
            }),
          update: (id, set) =>
            apiFetch(`/entities/${entityName}/update`, {
              method: "POST",
              body: { id, set },
            }),
          delete: (id) =>
            apiFetch(`/entities/${entityName}/delete`, {
              method: "POST",
              body: { id },
            }),
        };
      },
    },
  ),
  integrations: {
    Core: {
      InvokeLLM: (payload) =>
        apiFetch("/integrations/core/invokellm", {
          method: "POST",
          body: payload,
        }),
    },
  },
};

export default api;
