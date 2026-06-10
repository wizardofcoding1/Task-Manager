import { createContext, useEffect, useState } from "react";
import {
  loginUser,
  logoutUser,
  refreshSession as refreshSessionRequest,
  registerUser,
} from "../features/auth/auth.api.js";
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "../utils/tokenStore.js";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessTokenState, setAccessTokenState] = useState(() => getAccessToken());
  const [isInitializing, setIsInitializing] = useState(true);

  function applyAuthPayload(payload) {
    setAccessToken(payload.accessToken);
    setAccessTokenState(payload.accessToken);
    setUser(payload.user);
    return payload;
  }

  async function login(credentials) {
    const payload = await loginUser(credentials);
    return applyAuthPayload(payload);
  }

  async function register(credentials) {
    const payload = await registerUser(credentials);
    return applyAuthPayload(payload);
  }

  async function logout() {
    try {
      await logoutUser();
    } finally {
      clearAccessToken();
      setAccessTokenState(null);
      setUser(null);
    }
  }

  async function refreshSession() {
    const payload = await refreshSessionRequest();
    return applyAuthPayload(payload);
  }

  useEffect(() => {
    let isActive = true;

    async function initializeSession() {
      try {
        await refreshSession();
      } catch {
        clearAccessToken();
        if (isActive) {
          setAccessTokenState(null);
          setUser(null);
        }
      } finally {
        if (isActive) {
          setIsInitializing(false);
        }
      }
    }

    initializeSession();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken: accessTokenState,
        isInitializing,
        isAuthenticated: Boolean(user && accessTokenState),
        login,
        register,
        logout,
        refreshSession,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
