import React, { createContext, useState, useEffect, useContext } from 'react';

// Cria o contexto
const AuthContext = createContext();

// Provider que vai englobar a aplicação
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    // Carrega os dados do localStorage ao iniciar
    useEffect(() => {
        const storedUser = localStorage.getItem('@ImoveisPantanal:user');
        const storedToken = localStorage.getItem('@ImoveisPantanal:token');

        if (storedUser && storedToken) {
            setUser(JSON.parse(storedUser));
            setToken(storedToken);
        }

        setLoading(false);
    }, []);

    // Função de login para salvar no state e no storage
    const login = (userData, userToken) => {
        setUser(userData);
        setToken(userToken);
        localStorage.setItem('@ImoveisPantanal:user', JSON.stringify(userData));
        localStorage.setItem('@ImoveisPantanal:token', userToken);
    };

    // Função de logout para limpar state e storage
    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('@ImoveisPantanal:user');
        localStorage.removeItem('@ImoveisPantanal:token');
    };

    return (
        <AuthContext.Provider value={{ user, token, isAuthenticated: !!user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

// Hook customizado para facilitar o uso do contexto
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider');
    }
    return context;
}
