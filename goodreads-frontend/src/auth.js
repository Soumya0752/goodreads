// Everything about the token lives in this one file.
// api.js talks to the backend. auth.js talks to the browser's storage.

export function saveToken(token) {
  localStorage.setItem("token", token);
}

export function getToken() {
  return localStorage.getItem("token");
}

// true when a token is saved, false when not. The guard (PrivatePage) asks this.
export function isLoggedIn() {
  return getToken() !== null;
}

// Deletes the token. Logout uses it.
export function removeToken() {
  localStorage.removeItem("token");
}

// Reads the middle part of the token (the payload) and turns it into an object.
// Returns null when there is no token.
function getTokenPayload() {
  const token = getToken();
  if (!token) {
    return null;
  }

  const payloadPart = token.split(".")[1];
  const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/"); // atob does not accept - and _
  const jsonText = atob(base64);

  return JSON.parse(jsonText);
}

export function getUsername() {
  const payload = getTokenPayload();
  return payload ? payload.sub : "";
}

export function getRole() {
  const payload = getTokenPayload();
  return payload ? payload.role : "";
}

// Only ADMIN users can add, edit and delete things
export function isAdmin() {
  return getRole() === "ADMIN";
}
