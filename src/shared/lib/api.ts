// src/api/fetch.ts

import {createFetch} from '@vueuse/core';

const API_BASE_URL = import.meta.env.VITE_API_URL;

if (!API_BASE_URL) {
  throw new Error('The api endpoint is not set.');
}

/**
 * Custom useFetch function, configured to interact with the backend API.
 *
 * @remarks
 * - baseURL: The base URL of the API (from .env).
 * - headers: We secure the JSON.
 * - options.credentials: 'include' is CRUCIAL for Laravel Sanctum.
 * This ensures that cookies (including CSRF and session) are sent
 * on cross-origin requests.
 *
 * @returns {typeof useFetch} A preconfigured useFetch function.
 */
export const useApi = createFetch({
  baseUrl: API_BASE_URL,
  options: {},
  fetchOptions: {
    credentials: 'include',
  }
});


/**
 * @typedef {object} RequestOptions
 * @property {RequestInit['method']} [method] - The HTTP method, e.g., 'GET', 'POST', 'PUT', 'DELETE'.
 * @property {RequestInit['body']} [body] - The request body, typically used in POST/PUT (e.g., JSON.stringify(data)).
 * @property {RequestInit['headers']} [headers] - Additional HTTP headers.
 * @property {RequestInit['signal']} [signal] - A signal from AbortController to abort the request.
 */

/**
 * @description Makes an HTTP request using the native `fetch` API,
 * but preconfigured with the environment's base URL and the credentials
 * (cookies) required for authentication with Laravel Sanctum.
 * * @remarks
 * - **`credentials: 'include'`**: **CRUCIAL** for sending the session and CSRF cookies
 * required by Laravel Sanctum.
 * - **`Content-Type: application/json`**: Set by default for REST requests.
 * * @param {string} url - The specific endpoint to which the request will be made (e.g., '/login' or '/api/user').
 * The base URL (VITE_API_URL) is added automatically.
 * @param {RequestOptions} [options={}] - Standard `fetch` (RequestInit) configuration object
 * to override or add options.
 * @returns {Promise<Response>} The promise that resolves to the native `fetch` response (Response).
 * * @example
 * // Use in the authentication service for login (POST)
 * const response = await fetchApi('/login', {
 * method: 'POST',
 * body: JSON. stringify({ email: 'user@example.com', password: 'password' })
 * });
 * * @example
 * // Use to get the authenticated user (GET)
 * const response = await fetchApi('/api/user');
 */
export function fetchApi(url: string, options: RequestInit = {}) {
  const fullUrl = `${API_BASE_URL}${url}`;

  // 2. Obtener el token desde el store de Pinia
  const userStore = useUserStore();
  const token = userStore.token; // Asumiendo que tendrás una propiedad 'token' en tu store

  const authHeaders: Record<string, string> = {};
  if (token) {
    // 3. Si hay token, preparo la cabecera de autorización
    authHeaders['Authorization'] = `Bearer ${token}`;
  }

  const finalOptions: RequestInit = {
    ...options,
    credentials: 'include' as RequestCredentials,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      ...authHeaders, // 4. Añado la cabecera de autorización (si existe)
      ...options.headers,
    },
  };

  return fetch(fullUrl, finalOptions);
}
