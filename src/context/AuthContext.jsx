import { createContext, useState } from "react";
import * as authService from '../services/AuthService'

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [User, setUser] = useState(null);

    const login = async (email, password) => {
        try {
            const userData = await authService.login(email, password);
            setUser(userData);
        }catch(err) {
            throw err;
        }
    };

    const logout = () => {
        authService.logout();
        setUser(null)
        return true
    };

    const IsAuthenticated = !!localStorage.getItem("access_token");

    return(
        <AuthContext.Provider value={{User, login, logout, IsAuthenticated}}>
            {children}
        </AuthContext.Provider>
    )
}