// ============================================================
// ADMIN AUTH HELPERS
//
// "Remember me" checked  -> token/admin saved in localStorage
// "Remember me" unchecked -> token/admin saved in sessionStorage
//
// These helpers always check both, so admin stays logged in
// correctly either way (used by protected routes, topbar,
// settings, etc).
// ============================================================

export function getAdminToken() {

  return (
    localStorage.getItem("adminToken") ||
    sessionStorage.getItem("adminToken") ||
    null
  );

}

export function getAdminData() {

  let raw =
    localStorage.getItem("admin") ||
    sessionStorage.getItem("admin");

  if (!raw) {

    return null;

  }

  try {

    return JSON.parse(raw);

  } catch (error) {

    return null;

  }

}

export function clearAdminSession() {

  localStorage.removeItem("adminToken");
  localStorage.removeItem("admin");

  sessionStorage.removeItem("adminToken");
  sessionStorage.removeItem("admin");

}
