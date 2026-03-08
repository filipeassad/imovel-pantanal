import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Mail, Phone, Home, User, ArrowLeft } from 'lucide-react';
import PropertyGrid from '../components/PropertyGrid';

export default function CorretorDetalhe() {
    const { id } = useParams();
    const [corretor, setCorretor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

    useEffect(() => {
        const fetchCorretor = async () => {
            try {
                const response = await fetch(`${apiBaseUrl}/corretores/${id}`);
                if (!response.ok) {
                    if (response.status === 404) throw new Error('Corretor não encontrado.');
                    throw new Error('Erro ao buscar o perfil do corretor.');
                }
                const data = await response.json();
                setCorretor(data);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCorretor();
    }, [id]);

    if (loading) {
        return (
            <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
                <p>Carregando perfil do especialista...</p>
            </div>
        );
    }

    if (error || !corretor) {
        return (
            <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
                <h2>Oops!</h2>
                <p style={{ marginTop: '1rem', color: '#dc2626' }}>{error || 'Não foi possível carregar os dados.'}</p>
                <Link to="/corretores" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '2rem', textDecoration: 'none' }}>
                    <ArrowLeft size={16} /> Voltar para lista de Corretores
                </Link>
            </div>
        );
    }

    return (
        <div style={{ paddingBottom: '4rem', backgroundColor: '#f8fafc' }}>
            {/* Cabecalho de Perfil */}
            <div style={{ backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', paddingTop: '3rem', paddingBottom: '3rem', marginBottom: '3rem' }}>
                <div className="container">
                    <Link to="/corretores" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', textDecoration: 'none', marginBottom: '2rem', fontWeight: '500' }}>
                        <ArrowLeft size={16} /> Ver todos os corretores
                    </Link>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                        {corretor.foto ? (
                            <img
                                src={corretor.foto.url}
                                alt={corretor.nome}
                                style={{ width: '160px', height: '160px', borderRadius: '50%', objectFit: 'cover', marginBottom: '1.5rem', border: '5px solid #f1f5f9', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" }}
                            />
                        ) : (
                            <div style={{ width: '160px', height: '160px', borderRadius: '50%', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', border: '5px solid #f1f5f9', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
                                <User size={64} color="#94a3b8" />
                            </div>
                        )}

                        <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem', color: '#1e293b' }}>{corretor.nome}</h1>
                        <p style={{ color: '#0f172a', fontWeight: '500', marginBottom: '1.5rem', padding: '0.25rem 1rem', borderRadius: '1rem', backgroundColor: '#f1f5f9', display: 'inline-block' }}>
                            Corretor de Imóveis Associado
                        </p>

                        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', color: '#475569', fontSize: '1rem' }}>
                            {corretor.email && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Mail size={18} color="var(--primary-color)" />
                                    <a href={`mailto:${corretor.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>{corretor.email}</a>
                                </div>
                            )}

                            {corretor.whatsapp && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Phone size={18} color="var(--primary-color)" />
                                    <span>{corretor.whatsapp}</span>
                                </div>
                            )}

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Home size={18} color="var(--primary-color)" />
                                <span>{corretor._count.imoveis} Imóveis Disponíveis na Plataforma</span>
                            </div>
                        </div>

                        {corretor.whatsapp && (
                            <div style={{ marginTop: '2.5rem' }}>
                                <a
                                    href={`https://wa.me/55${corretor.whatsapp.replace(/\D/g, '')}?text=Olá! Encontrei seu perfil na Imóveis Pantanal e gostaria de ajuda com informações sobre imóveis.`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary"
                                    style={{
                                        backgroundColor: '#25D366',
                                        color: 'white',
                                        padding: '1rem 2rem',
                                        borderRadius: '0.5rem',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.75rem',
                                        textDecoration: 'none',
                                        fontWeight: 'bold',
                                        fontSize: '1.1rem',
                                        boxShadow: '0 4px 6px -1px rgba(37, 211, 102, 0.4)'
                                    }}
                                >
                                    <Phone size={24} /> Falar com {corretor.nome.split(' ')[0]}
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Listagem de Imóveis do Corretor */}
            <div className="container">
                <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid #e2e8f0', paddingBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.5rem', color: '#1e293b' }}>
                        Catálogo de Imóveis ({corretor._count.imoveis})
                    </h2>
                </div>

                {/* Reutilizando a prop Filters para aplicar o filtro estático via PropertyGrid */}
                <PropertyGrid filters={{ corretor_id: corretor.id }} />

            </div>
        </div>
    );
}
