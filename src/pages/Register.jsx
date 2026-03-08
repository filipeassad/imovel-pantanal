import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Phone, IdCard } from 'lucide-react';

export default function Register() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        whatsapp: '',
        papel: 'CLIENTE',
        senha: '',
        termos: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/usuarios`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nome: formData.nome,
                    email: formData.email,
                    senha: formData.senha,
                    whatsapp: formData.whatsapp,
                    papel: formData.papel
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Erro ao criar conta');
            }

            setSuccess('Conta criada com sucesso! Redirecionando...');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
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
                <div className="login-banner" style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80)' }}>
                    <div className="banner-overlay">
                        <h2>Criar Conta</h2>
                        <p>Junte-se ao Imóveis Pantanal e encontre o imóvel dos seus sonhos ou gerencie suas vendas.</p>
                    </div>
                </div>

                {/* Form Section */}
                <div className="login-content" style={{ padding: '2rem 3rem' }}>
                    {error && <div className="error-message" style={{ color: '#dc3545', backgroundColor: '#f8d7da', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>{error}</div>}
                    {success && <div className="success-message" style={{ color: '#198754', backgroundColor: '#d1e7dd', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>{success}</div>}
                    <form className="login-form" onSubmit={handleSubmit}>
                        <div className="form-group form-group-icon">
                            <label>Nome Completo</label>
                            <div className="input-wrapper">
                                <User size={18} className="input-icon" />
                                <input type="text" name="nome" value={formData.nome} onChange={handleChange} placeholder="Seu nome completo" required />
                            </div>
                        </div>

                        <div className="form-group form-group-icon">
                            <label>E-mail</label>
                            <div className="input-wrapper">
                                <Mail size={18} className="input-icon" />
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="exemplo@email.com" required />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group form-group-icon">
                                <label>WhatsApp</label>
                                <div className="input-wrapper">
                                    <Phone size={18} className="input-icon" />
                                    <input type="tel" name="whatsapp" value={formData.whatsapp} onChange={handleChange} placeholder="(00) 00000-0000" />
                                </div>
                            </div>

                            <div className="form-group form-group-icon">
                                <label>Perfil</label>
                                <div className="input-wrapper">
                                    <IdCard size={18} className="input-icon" />
                                    <select name="papel" value={formData.papel} onChange={handleChange} style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', outline: 'none', color: 'var(--text-dark)', appearance: 'none', backgroundColor: '#fff' }} required>
                                        <option value="CLIENTE">Cliente</option>
                                        <option value="CORRETOR">Corretor</option>
                                        <option value="ADMIN">Administrador</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="form-group form-group-icon">
                            <label>Senha</label>
                            <div className="input-wrapper">
                                <Lock size={18} className="input-icon" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="senha"
                                    value={formData.senha}
                                    onChange={handleChange}
                                    placeholder="Crie uma senha forte"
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

                        <div className="login-options" style={{ justifyContent: 'flex-start', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                            <label className="checkbox-label" style={{ alignItems: 'flex-start' }}>
                                <input type="checkbox" name="termos" checked={formData.termos} onChange={handleChange} required style={{ marginTop: '0.25rem' }} />
                                <span>Concordo com os <Link to="#" className="forgot-password" style={{ display: 'inline' }}>Termos de Uso</Link> e <Link to="#" className="forgot-password" style={{ display: 'inline' }}>Política de Privacidade</Link>.</span>
                            </label>
                        </div>

                        <button type="submit" className="btn-primary full-width btn-login" disabled={loading}>
                            {loading ? 'Cadastrando...' : 'Cadastrar Agora'} {!loading && <span className="arrow">→</span>}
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
                            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fb/Facebook_icon_2013.svg" alt="Facebook" className="social-icon" /> Facebook
                        </button>
                    </div>

                    <p className="signup-prompt">
                        Já tem uma conta? <Link to="/login">Faça login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
