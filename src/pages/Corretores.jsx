import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Home, User } from 'lucide-react';

export default function Corretores() {
    const [corretores, setCorretores] = useState([]);
    const [loading, setLoading] = useState(true);

    const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

    useEffect(() => {
        const fetchCorretores = async () => {
            try {
                const response = await fetch(`${apiBaseUrl}/corretores`);
                if (!response.ok) throw new Error('Erro ao buscar corretores');
                const data = await response.json();
                setCorretores(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchCorretores();
    }, []);

    if (loading) {
        return (
            <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
                <p>Carregando nossos especialistas...</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2>Nossos Corretores Parceiros</h2>
                <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Profissionais experientes prontos para encontrar o imóvel ideal para você.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {corretores.map(corretor => (
                    <div key={corretor.id} style={{
                        backgroundColor: 'white',
                        borderRadius: '1rem',
                        padding: '2rem',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        transition: 'transform 0.2s',
                        cursor: 'pointer'
                    }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        {corretor.foto ? (
                            <img
                                src={corretor.foto.url}
                                alt={corretor.nome}
                                style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', marginBottom: '1.5rem', border: '4px solid #f1f5f9' }}
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" }}
                            />
                        ) : (
                            <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', border: '4px solid #f1f5f9' }}>
                                <User size={48} color="#94a3b8" />
                            </div>
                        )}

                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#1e293b' }}>{corretor.nome}</h3>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', marginBottom: '0.5rem' }}>
                            <Home size={16} />
                            <span style={{ fontSize: '0.875rem' }}>{corretor._count.imoveis} Imóveis Disponíveis</span>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', width: '100%' }}>
                            <Link to={`/corretores/${corretor.id}`} className="btn-primary" style={{ flex: 1, textDecoration: 'none' }}>
                                Ver Perfil
                            </Link>

                            {corretor.whatsapp && (
                                <a
                                    href={`https://wa.me/55${corretor.whatsapp.replace(/\D/g, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        backgroundColor: '#25D366',
                                        color: 'white',
                                        padding: '0.5rem 1rem',
                                        borderRadius: '0.5rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                    title="Chamar no WhatsApp"
                                >
                                    <Phone size={20} />
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            {corretores.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem' }}>
                    Nenhum corretor parceiro encontrado.
                </div>
            )}
        </div>
    );
}
