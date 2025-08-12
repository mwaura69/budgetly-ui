'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    showAuthModal: boolean;
    setShowAuthModal: (show: boolean) => void;
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (email: string, password: string, name: string) => Promise<void>;
    signOut: () => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [showAuthModal, setShowAuthModal] = useState(false);

    // Simulate checking for existing session
    useEffect(() => {
        const checkAuth = async () => {
            try {
                // Simulate checking localStorage or session
                const savedUser = localStorage.getItem('user');
                if (savedUser) {
                    setUser(JSON.parse(savedUser));
                }
            } catch (error) {
                console.error('Auth check failed:', error);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, []);

    const signIn = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Mock successful login
            const mockUser: User = {
                id: '1',
                email,
                name: email.split('@')[0],
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
            };

            setUser(mockUser);
            localStorage.setItem('user', JSON.stringify(mockUser));
            setShowAuthModal(false);
        } catch (error) {
            throw new Error('Invalid credentials');
        } finally {
            setIsLoading(false);
        }
    };

    const signUp = async (email: string, password: string, name: string) => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Mock successful signup
            const mockUser: User = {
                id: Date.now().toString(),
                email,
                name,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
            };

            setUser(mockUser);
            localStorage.setItem('user', JSON.stringify(mockUser));
            setShowAuthModal(false);
        } catch (error) {
            throw new Error('Signup failed');
        } finally {
            setIsLoading(false);
        }
    };

    const signOut = async () => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));

            setUser(null);
            localStorage.removeItem('user');
        } catch (error) {
            console.error('Sign out failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const resetPassword = async (email: string) => {
        // Simulate password reset
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Password reset email sent to:', email);
    };

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            showAuthModal,
            setShowAuthModal,
            signIn,
            signUp,
            signOut,
            resetPassword,
        }}>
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