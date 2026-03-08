import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logoImg from '../assets/img/logo.png';
import { useAuth } from '../context/AuthContext';
import { User, Heart, LogOut, Building } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Imagem base (Profile Genérico)
    const baseAvatarUrl = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80";

    const handleLogout = () => {
        logout();
        setDropdownOpen(false);
        navigate('/');
    };

    // Fechar menu ao clicar fora
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-logo">
                    <img src={logoImg} alt="Logo Imóveis Pantanal" className="logo-image" />
                    <Link to="/" style={{ color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.25rem' }}>Imóveis Pantanal</Link>
                </div>

                <ul className="navbar-links">
                    <li><Link to="/" style={{ color: 'var(--primary-color)' }}>Início</Link></li>
                    <li><Link to="/comprar">Comprar</Link></li>
                    <li><Link to="/alugar">Alugar</Link></li>
                    <li><Link to="/corretores">Corretores</Link></li>
                </ul>

                <div className="navbar-actions">
                    {!user ? (
                        <>
                            <Link to="/cadastro" className="btn-primary" style={{ textDecoration: 'none' }}>Cadastrar</Link>
                            <Link to="/login" className="btn-secondary" style={{ textDecoration: 'none' }}>Fazer Login</Link>
                        </>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }} ref={dropdownRef}>
                            <div className="relative">
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                                >
                                    <span style={{ color: '#475569', fontWeight: 500 }}>Olá, {user.nome.split(' ')[0]}</span>
                                    <img
                                        className="navbar-avatar"
                                        src={user.foto?.url || baseAvatarUrl}
                                        alt={user.nome}
                                    />
                                </button>
                            </div>

                            {/* Dropdown Menu */}
                            {dropdownOpen && (
                                <div className="user-dropdown-menu">
                                    <Link to="/perfil" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                                        <User size={18} />
                                        <span>Editar Perfil</span>
                                    </Link>
                                    {user?.papel === 'CORRETOR' && (
                                        <Link to="/meus-imoveis" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                                            <Building size={18} />
                                            <span>Meus Imóveis</span>
                                        </Link>
                                    )}
                                    <Link to="/favoritos" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                                        <Heart size={18} />
                                        <span>Meus Favoritos</span>
                                    </Link>
                                    <div className="dropdown-divider"></div>
                                    <button onClick={handleLogout} className="dropdown-item dropdown-logout">
                                        <LogOut size={18} />
                                        <span>Sair</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
