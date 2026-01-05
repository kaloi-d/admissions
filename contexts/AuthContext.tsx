import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserRole, Permission, rolePermissions } from '../types/models';

interface User {
  email: string;
  role: UserRole;
  // Add other user fields as needed
}

export type { UserRole };

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
  hasPermission: (permission: Permission) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Hardcoded authorized users with roles
const authorizedUsers: Record<string, UserRole> = {
  'admin@kise.edu': 'admin',
  'admin2@kise.edu': 'admin',
  'teacher1@kise.edu': 'teacher',
  'teacher2@kise.edu': 'teacher',
  'teacher3@kise.edu': 'teacher',
  'officer1@kise.edu': 'admissions_officer',
  'officer2@kise.edu': 'admissions_officer',
  'officer3@kise.edu': 'admissions_officer',
  'officer4@kise.edu': 'admissions_officer',
  'officer5@kise.edu': 'admissions_officer',
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await AsyncStorage.getItem('user');
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (error) {
        console.error('Error loading user:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    // Basic validation - in a real app, you'd validate against a server
    if (email && password) {
      const role = authorizedUsers[email];
      if (!role) {
        throw new Error('Unauthorized user');
      }
      const user = { email, role };
      setUser(user);
      await AsyncStorage.setItem('user', JSON.stringify(user));
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('user');
  };

  const hasPermission = (permission: Permission): boolean => {
    if (!user?.role) return false;
    return rolePermissions[user.role].includes(permission);
  };

  return (
    <AuthContext.Provider value={{ user, role: user?.role || null, login, logout, isLoading, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};