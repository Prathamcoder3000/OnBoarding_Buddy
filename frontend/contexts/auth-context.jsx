"use client";
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
// ─── Mock credential store ─────────────────────────────────────────────────────
// In a real app this lives on your backend. Here we have one demo account
// plus any account created through the sign-up page.
const DEMO_ACCOUNTS = {
    'admin@devsight.ai': {
        password: 'devsight123',
        name: 'John Doe',
        email: 'admin@devsight.ai',
        id: 'user-001',
        role: 'Senior Developer',
        avatar: '',
    },
    'demo@company.com': {
        password: 'password123',
        name: 'Alex Johnson',
        email: 'demo@company.com',
        id: 'user-002',
        role: 'Lead Engineer',
        avatar: '',
    },
};
// ─── Context ──────────────────────────────────────────────────────────────────
const AuthContext = createContext(undefined);
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
// ─── Public routes (no auth required) ─────────────────────────────────────────
const PUBLIC_ROUTES = ['/', '/login', '/signup'];
// ─── Provider ─────────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();
    // ── Hydrate session from localStorage on mount ──────────────────────────────
    useEffect(() => {
        const hydrate = () => {
            try {
                const token = localStorage.getItem('authToken');
                const stored = localStorage.getItem('user');
                if (token && stored) {
                    const parsed = JSON.parse(stored);
                    setUser(parsed);
                }
            }
            catch {
                localStorage.removeItem('authToken');
                localStorage.removeItem('user');
            }
            finally {
                setIsLoading(false);
            }
        };
        hydrate();
    }, []);
    // ── Route guard ─────────────────────────────────────────────────────────────
    useEffect(() => {
        if (isLoading)
            return;
        const isPublic = PUBLIC_ROUTES.includes(pathname);
        if (!user && !isPublic) {
            router.replace('/login');
        }
        // Redirect already-authed users away from login/signup
        if (user && (pathname === '/login' || pathname === '/signup')) {
            router.replace('/dashboard');
        }
    }, [user, isLoading, pathname, router]);
    // ── Credential-validated login ──────────────────────────────────────────────
    const login = useCallback(async (email, password) => {
        // Simulate network round-trip
        await new Promise(resolve => setTimeout(resolve, 900));
        // Check demo accounts first
        const account = DEMO_ACCOUNTS[email.toLowerCase()];
        if (account && account.password === password) {
            const { password: _pw, ...userData } = account;
            setUser(userData);
            localStorage.setItem('authToken', `mock-jwt-${userData.id}-${Date.now()}`);
            localStorage.setItem('user', JSON.stringify(userData));
            return { success: true };
        }
        // Check sign-up created accounts stored in localStorage
        try {
            const signupAccounts = JSON.parse(localStorage.getItem('signupAccounts') || '{}');
            const signupAccount = signupAccounts[email.toLowerCase()];
            if (signupAccount && signupAccount.password === password) {
                const { password: _pw, ...userData } = signupAccount;
                setUser(userData);
                localStorage.setItem('authToken', `mock-jwt-${userData.id}-${Date.now()}`);
                localStorage.setItem('user', JSON.stringify(userData));
                return { success: true };
            }
        }
        catch {
            // ignore parse errors
        }
        return { success: false, error: 'Invalid email or password. Try admin@devsight.ai / devsight123' };
    }, []);
    // ── Direct login (used by signup page) ─────────────────────────────────────
    const loginWithData = useCallback((userData) => {
        setUser(userData);
        localStorage.setItem('authToken', `mock-jwt-${userData.id}-${Date.now()}`);
        localStorage.setItem('user', JSON.stringify(userData));
    }, []);
    // ── Profile Updates ────────────────────────────────────────────────────────
    const updateUser = useCallback((data) => {
        setUser(prev => {
            if (!prev)
                return prev;
            const updated = { ...prev, ...data };
            localStorage.setItem('user', JSON.stringify(updated));
            // Also update signupAccounts if it exists there
            try {
                const signupAccounts = JSON.parse(localStorage.getItem('signupAccounts') || '{}');
                if (signupAccounts[updated.email.toLowerCase()]) {
                    signupAccounts[updated.email.toLowerCase()] = {
                        ...signupAccounts[updated.email.toLowerCase()],
                        ...data
                    };
                    localStorage.setItem('signupAccounts', JSON.stringify(signupAccounts));
                }
            }
            catch { }
            return updated;
        });
    }, []);
    // ── Logout ─────────────────────────────────────────────────────────────────
    const logout = useCallback(() => {
        setUser(null);
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        sessionStorage.removeItem('authToken');
        router.push('/login');
    }, [router]);
    return (<AuthContext.Provider value={{ user, isLoading, login, loginWithData, updateUser, logout }}>
      {children}
    </AuthContext.Provider>);
}
