import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';
            const response = await fetch(`${apiBaseUrl}/usuarios/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, senha }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Erro ao realizar login');
            }

            // data = { usuario: { ... }, token: "..." }
            login(data.usuario, data.token);
            navigate('/'); // Redireciona para Home
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                {/* Banner Section */}
                <div className="login-banner">
                    <div className="banner-overlay">
                        <h2>Bem-vindo de volta</h2>
                        <p>Acesse seu portal imobiliário personalizado</p>
                    </div>
                </div>

                {/* Form Section */}
                <div className="login-content">
                    {error && <div className="error-message" style={{ color: '#dc3545', backgroundColor: '#f8d7da', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>{error}</div>}
                    <form className="login-form" onSubmit={handleSubmit}>
                        <div className="form-group form-group-icon">
                            <label>Endereço de E-mail</label>
                            <div className="input-wrapper">
                                <Mail size={18} className="input-icon" />
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@exemplo.com" required />
                            </div>
                        </div>

                        <div className="form-group form-group-icon">
                            <label>Senha</label>
                            <div className="input-wrapper">
                                <Lock size={18} className="input-icon" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    className="btn-toggle-password"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <div className="login-options">
                            <label className="checkbox-label">
                                <input type="checkbox" /> Lembrar-me
                            </label>
                            <a href="#" className="forgot-password">Esqueceu a Senha?</a>
                        </div>

                        <button type="submit" className="btn-primary full-width btn-login" disabled={loading}>
                            {loading ? 'Entrando...' : 'Entrar na Conta'} {!loading && <span className="arrow">→</span>}
                        </button>
                    </form>

                    <div className="divider">
                        <span>Ou continue com</span>
                    </div>

                    <div className="social-login">
                        <button className="btn-outline-flex full-width">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="social-icon" /> Google
                        </button>
                        <button className="btn-outline-flex full-width">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" className="social-icon" /> Apple
                        </button>
                    </div>

                    <p className="signup-prompt">
                        Não tem uma conta? <Link to="/cadastro">Crie uma conta</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
