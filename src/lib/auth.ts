import { setAuthTokenGetter } from "@workspace/api-client-react";

export function getAuthToken() {
  return localStorage.getItem("rg-token");
}

export function setAuthToken(token: string) {
  localStorage.setItem("rg-token", token);
}

export function removeAuthToken() {
  localStorage.removeItem("rg-token");
}

export function getAuthUser() {
  const userStr = localStorage.getItem("rg-user");
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch (e) {
    return null;
  }
}

export function setAuthUser(user: any) {
  localStorage.setItem("rg-user", JSON.stringify(user));
}

export function removeAuthUser() {
  localStorage.removeItem("rg-user");
}

export function initAuth() {
  setAuthTokenGetter(() => getAuthToken());
}
