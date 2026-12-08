import { createContext, useCallback, useContext, useState } from 'react';

const AUTH_STORAGE_KEY = 'swiftparcel_auth';

const AuthContext = createContext(null);

function readStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      return { customer: null, token: null };
    }
    const parsed = JSON.parse(raw);
    return {
      customer: parsed.customer || null,
      token: parsed.token || null,
    };
  } catch {
    return { customer: null, token: null };
  }
}

export function AuthProvider({ children }) {
  const initial = readStoredAuth();
  const [customer, setCustomer] = useState(initial.customer);
  const [token, setToken] = useState(initial.token);

  const role = customer?.role || null;

  const login = useCallback((customerData, authToken) => {
    setCustomer(customerData);
    setToken(authToken);
    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({ customer: customerData, token: authToken })
    );
  }, []);

  const logout = useCallback(() => {
    setCustomer(null);
    setToken(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}

export default AuthContext;
