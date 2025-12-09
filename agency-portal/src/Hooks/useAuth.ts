import { useState, useEffect } from 'react';

interface User {
  uid: string;
  name: string;
  agencyId: string;
  role: string;
}

interface AuthResult {
  user: User | null;
  isAuthenticated: boolean;
  logout: () => void;
  loading: boolean;
}

export const useAuth = (): AuthResult => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = () => {
      const storedData = localStorage.getItem('agency-info');
      if (storedData) {
        try {
          const parsed = JSON.parse(storedData);
          setUser(parsed.user);
        } catch {
          localStorage.removeItem('agency-info');
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    // Async wrapper avoids StrictMode warning
    setTimeout(loadUser, 0);
  }, []);

  const logout = () => {
    localStorage.removeItem('agency-info');
    setUser(null);
  };

  const isAuthenticated = !!user;

  return { user, isAuthenticated, logout, loading };
};
