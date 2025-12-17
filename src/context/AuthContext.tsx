'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface AuthContextType {
    isAuthenticated: boolean;
    currentUser: { username: string; name: string; avatar: string } | null;
    login: (username: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    // Simple state without localStorage check on mount to avoid hydration issues
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentUser, setCurrentUser] = useState<{ username: string; name: string; avatar: string } | null>(null);
    const router = useRouter();

    const login = (username: string) => {
        const user = {
            username: username || 'current_user',
            name: username || 'User',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + username
        };

        setIsAuthenticated(true);
        setCurrentUser(user);

        // Save to localStorage after state update (client-side only)
        if (typeof window !== 'undefined') {
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('currentUser', JSON.stringify(user));
        }

        router.push('/');
    };

    const logout = () => {
        setIsAuthenticated(false);
        setCurrentUser(null);

        // Clear localStorage
        if (typeof window !== 'undefined') {
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('currentUser');
        }

        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, currentUser, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
