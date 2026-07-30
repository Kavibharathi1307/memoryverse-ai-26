import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// -------------------------------------------------------------------
// Authentication context — manages user state with localStorage
// persistence so the session survives page refreshes.
// -------------------------------------------------------------------
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('memoryverse_user');
      if (saved) setUser(JSON.parse(saved));
    } catch {
      // Ignore parse errors
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (userData) => {
    const userObj = {
      name: userData.name || 'Guest',
      email: userData.email || 'guest@memoryverse.ai',
    };
    setUser(userObj);
    localStorage.setItem('memoryverse_user', JSON.stringify(userObj));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('memoryverse_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
