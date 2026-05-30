import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  loginWithSocial: (provider: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USER = {
  email: 'prueba@alfawear23',
  password: '12345',
  name: 'Usuario Demo'
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (email: string, password: string): boolean => {
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      setUser({ email: DEMO_USER.email, name: DEMO_USER.name });
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string): boolean => {
    setUser({ email, name });
    setIsAuthenticated(true);
    return true;
  };

  const loginWithSocial = (provider: string) => {
    setUser({ email: `user@${provider}.com`, name: `Usuario ${provider}` });
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, loginWithSocial, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
