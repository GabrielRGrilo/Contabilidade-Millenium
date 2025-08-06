import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(!!sessionStorage.getItem("token"));
    const [tipoUsuario, setTipoUsuario] = useState(sessionStorage.getItem("tipo_usuario") || null);

    useEffect(() => {
        const handleStorageChange = () => {
            setIsAuthenticated(!!sessionStorage.getItem("token"));
            setTipoUsuario(sessionStorage.getItem("tipo_usuario"));
        };

        window.addEventListener("storage", handleStorageChange);
        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const login = (token, tipo_usuario) => {
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("tipo_usuario", tipo_usuario);
        setIsAuthenticated(true);
        setTipoUsuario(tipo_usuario);
    };
    
    const logout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("tipo_usuario");
        setIsAuthenticated(false);
        setTipoUsuario(null);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, tipoUsuario, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};