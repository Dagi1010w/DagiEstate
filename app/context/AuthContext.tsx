import { useContext, createContext, type PropsWithChildren } from 'react';
import { useStorageState } from '@/hooks/useStorageState';
import { router } from 'expo-router';
import axios from 'axios';
import axiosInstance from '../config/axiosConfig';
import { jwtDecode } from 'jwt-decode';

interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    credits: number | null;

}

interface AuthContextType {
    signIn: (token: string, user: User) => Promise<void>;
    signOut: () => Promise<void>;
    session?: string | null;
    user?: User | null;
    isLoading: boolean;
    updatedUser: (userData: any) => Promise<void>;
    isTokenExpired: () => boolean;
}

const AuthContext = createContext<AuthContextType>({
    signIn: async () => {},
    signOut: async () => {},
    session: null,
    user: null,
    isLoading: false,
    updatedUser: async () => {},
    isTokenExpired: () => false,
});

export function useSession() {
    const value = useContext(AuthContext);
    if (process.env.NODE_ENV !== 'production') {
        if (!value) {
            throw new Error('useSession must be Wrapped in a <SessionProvider />');
        }
    }
    return value;
}

export function SessionProvider({ children }: PropsWithChildren){
    const [[isLoading, session], setSession] = useStorageState('session');
    const [[, user], setUser] = useStorageState('user');

    const updateUser = async (userData:any) => {
        await setUser(userData);
    }

    const handleSignOut = async () => {
        try {
            if(session){
                await axiosInstance.post('/api/logout', null, {
                    headers: {
                        'Authorization': `Bearer ${session}`
                    }
                });

                setSession(null);
                setUser(null);
                router.replace('/sign-in');
            }

        } catch (error){
            console.error('Logout Error:', error);
        }
    };

    const loadUserInfo = async (token: string) => {
        try {
            const response = await axiosInstance.get('/api/user', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            setUser(JSON.stringify(response.data));
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status ===401) {
                // Clear session and user data on unauthorized access
                setSession(null);
                setUser(null);
                // Don't auto-redirect to prevent app shutdown, let AuthGuard handle navigation
            }else{
                console.error('Error fetching user info:', error);
            }

        }
    };



    const parsedUser = user ? (() => {
        try {
            return JSON.parse(user);
        } catch(e) {
            console.error('Error parsing user data:', e);
            return null;
        }
    })() : null;


    const handleUpdateUser = async (userData: any) => {
         try {
            const userString = JSON.stringify(userData);
            await setUser(userString);
        } catch(e) {
            console.error('Failed to update user', e);
            throw e;
        }
    };

    const isTokenExpired = () => {
        if (!session || session.split('.').length !== 3) return true;
        try {
            const decoded: any = jwtDecode(session);
            const currentTime = Date.now() / 1000;
            return decoded.exp < currentTime;
        } catch (error) {
            console.error('Error decoding token:', error);
            return true;
        }
    };

    const handleSignIn = async ( token: string, userData: User) => {
         try {
            await setSession(token);
            await setUser(JSON.stringify(userData));
        } catch(e) {
            console.error('Failed to sign in', e);
            throw e;
        }
    }

    return (
        <AuthContext.Provider
            value={{
                signIn: handleSignIn,
                signOut: handleSignOut,
                session,
                user: parsedUser,
                isLoading,
                updatedUser: handleUpdateUser,
                isTokenExpired,
            }}>
                {children}
        </AuthContext.Provider>
    );
}