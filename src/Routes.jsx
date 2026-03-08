import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PropertyDetails from './pages/PropertyDetails';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Register from './pages/Register';
import Perfil from './pages/Perfil';
import CadastroImovel from './pages/CadastroImovel';
import MeusImoveis from './pages/MeusImoveis';
import Corretores from './pages/Corretores';
import CorretorDetalhe from './pages/CorretorDetalhe';
import MeusFavoritos from './pages/MeusFavoritos';
import { useAuth } from './context/AuthContext';

// PrivateRoute component to protect routes
function PrivateRoute({ children, allowedRoles }) {
    const { isAuthenticated, user, loading } = useAuth(); // Extraímos user e loading

    if (loading) {
        return <div>Carregando...</div>; // Evita redirecionar antes de conferir o localStorage
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Se a rota exige papéis específicos, vemos se o usuário os possui
    if (allowedRoles && user && !allowedRoles.includes(user.papel)) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <div className="app">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/comprar" element={<Home finalidadeFija="VENDA" tituloGrid="Imóveis para comprar" />} />
                    <Route path="/alugar" element={<Home finalidadeFija="ALUGUEL" tituloGrid="Imóveis para alugar" />} />
                    <Route path="/property/:id" element={<PropertyDetails />} />
                    <Route path="/corretores" element={<Corretores />} />
                    <Route path="/corretores/:id" element={<CorretorDetalhe />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/cadastro" element={<Register />} />
                    {/* Rota Protegida de Perfil */}
                    <Route path="/perfil" element={
                        <PrivateRoute>
                            <Perfil />
                        </PrivateRoute>
                    } />

                    <Route path="/favoritos" element={
                        <PrivateRoute>
                            <MeusFavoritos />
                        </PrivateRoute>
                    } />

                    <Route path="/imoveis/novo" element={
                        <PrivateRoute allowedRoles={['CORRETOR']}>
                            <CadastroImovel />
                        </PrivateRoute>
                    } />

                    {/* Rota Protegida Meus Imóveis (Corretores) */}
                    <Route path="/meus-imoveis" element={
                        <PrivateRoute allowedRoles={['CORRETOR']}>
                            <MeusImoveis />
                        </PrivateRoute>
                    } />

                    <Route path="/imoveis/:id/editar" element={
                        <PrivateRoute allowedRoles={['CORRETOR']}>
                            <CadastroImovel />
                        </PrivateRoute>
                    } />

                    <Route path="*" element={<NotFound />} />
                </Routes>
                <Footer />
            </div>
        </BrowserRouter>
    );
}
