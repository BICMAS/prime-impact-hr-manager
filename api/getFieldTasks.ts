import { getAccessToken } from "../utils/auth";

const BASE_URL =
  "https://bicmas-academy-main-backend-production.up.railway.app";

export async function getFieldTasks() {
  const token = getAccessToken();
  if (!token) throw new Error("No access token");

  const res = await fetch(`${BASE_URL}/api/v1/field-tasks`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to fetch field tasks");
  }

  const data = await res.json();
  return data.data ?? data;
}