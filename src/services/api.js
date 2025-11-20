const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

// ------------------------
// Create Link
// ------------------------
export async function createLink(payload) {
  const res = await fetch(`${BASE_URL}/api/createLink`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `Request failed: ${res.status}`);
  }

  return res.json();
}

// ------------------------
// List Links
// ------------------------
export async function listLinks() {
  const res = await fetch(`${BASE_URL}/api/links`, {
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `Request failed: ${res.status}`);
  }

  return res.json();
}

// ------------------------
// Get single link by code
// ------------------------
export async function getLink(code) {
  const res = await fetch(`${BASE_URL}/api/link/${code}`, {
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `Request failed: ${res.status}`);
  }

  return res.json();
}

// ------------------------
// Delete link by code
// ------------------------
export async function deleteLink(code) {
  const res = await fetch(`${BASE_URL}/api/link/${code}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `Request failed: ${res.status}`);
  }

  return res.json();
}


