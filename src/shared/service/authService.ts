// src/api/authService.ts

import {fetchApi} from '@/lib/api.ts'
import {useUserStore} from '@/store/userStore';

interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * @description Sanctum STEP 1: Get the CSRF cookie.
 * @returns {Promise<void>}
 */
async function getCsrfCookie(): Promise<void> {
// We just need to make a GET call to the special Sanctum endpoint.
// The 'fetchApi' key ensures that 'credentials: "include"' is used.
  const response = await fetchApi('/sanctum/csrf-cookie', {
    method: 'GET'
  });

  if (!response.ok) {
    throw new Error(`Failed to get CSRF cookie: ${response.statusText}`);
  }
}

/**
 * @description Performs user authentication.
 */
export async function login(credentials: LoginCredentials): Promise<void> {
  const userStore = useUserStore();

  try {
    // 1. Get the CSRF cookie first (Sanctum requirement)
    await getCsrfCookie();

    // 2. Attempt to log in (POST)
    const loginResponse = await fetchApi('/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });

    if (!loginResponse.ok) {
      // Assuming the backend sends a JSON with the error if it's not 2xx
      const errorData = await loginResponse.json();
      throw new Error(errorData.message || 'Invalid credentials.');
    }

    // 3. Get the authenticated user's details
    const userResponse = await fetchApi('/api/user', {method: 'GET'});

    if (!userResponse.ok) {
      throw new Error('Login started, but the user couldn\'t be fetched.');
    }

    const userData = await userResponse.json();

    // 4. Store the user in the store
    userStore.setUser(userData);
    console.log("Login successful. User:", userData.name);

  } catch (error) {
    console.error("Login failed:", error);
    userStore.clearUser();
    throw error;
  }
}

/**
 * @description Logs the user out.
 */
export async function logout(): Promise<void> {
  const userStore = useUserStore();
  try {
// Call the logout endpoint (POST)
    const response = await fetchApi('/logout', {
      method: 'POST'
    });

    if (!response.ok) {
      throw new Error(`Logout failed: ${response.statusText}`);
    }

    userStore.clearUser();
    console.log("Logout successful.");

  } catch (error) {
    console.error("Logout failed:", error);
    userStore.clearUser();
    throw error;
  }
}
