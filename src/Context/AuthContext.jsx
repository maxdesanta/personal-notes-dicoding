import React, { createContext, useEffect, useMemo, useState, useContext } from 'react'
import { getUserLogged, putStorage } from '../utils/api-data';

const AuthContext = createContext(null);

export function AuthProvider({children}) {
    const [authUser, setAuthUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkUserSession() {
            const token = localStorage.getItem('token');
            if (token) {
                const { error, data } = await getUserLogged();

                if (!error) {
                    setAuthUser(data);
                }
            }

            setLoading(false);
        }

        checkUserSession();
    }, []);

    const loginSuccess = async (token) => {
        putStorage(token);
        const { error, data } = await getUserLogged();

        if (!error) {
            console.log('2. Data pengguna diterima:', data); 
            setAuthUser(data);
        }
    }

    const logout = () => {
        localStorage.removeItem('token');
        setAuthUser(null);
        putStorage('');
    }

    const contextVal = useMemo(() => ({
        authUser,
        loginSuccess,
        logout,
        loading
    }), [authUser, loading]);

    return (
        <AuthContext.Provider value={contextVal}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    return useContext(AuthContext);
};