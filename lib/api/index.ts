/**
 * Central API Client Layer
 * Handles all fetch requests to backend securely
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

export async function fetcher<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = endpoint.startsWith("http") ? endpoint : `${BASE_URL}${endpoint}`;
  
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}
