import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, MapPin, Edit, Eye, PlusCircle, Building, TrendingUp, Tag, Heart } from 'lucide-react';

export default function MeusImoveis() {
    const { token, user } = useAuth();
    const navigate = useNavigate();

    const [imoveis, setImoveis] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('Todos os Status');

    useEffect(() => {
        fetchMeusImoveis();
    }, []);

    const fetchMeusImoveis = async () => {
        try {
            const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';
            // Buscar apenas os imóveis deste corretor (Aumentando o limite para a lista do corretor)
            const response = await fetch(`${apiBaseUrl}/imoveis?corretor_id=${user.id}&limit=100`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const result = await response.json();

            if (response.ok) {
                // Compatibilidade com nova API Paginada ({data: [], total: X}) e Antiga ([])
                const propriedadesObj = result.data || result;
                setImoveis(propriedadesObj);
            } else {
                console.error("Erro na API:", result);
            }
        } catch (error) {
            console.error("Erro ao buscar imóveis:", error);
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    // Derived states
    const filteredImoveis = (imoveis || []).filter(imovel => {
        const matchesSearch = imovel.titulo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (imovel.endereco?.bairro || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'Todos os Status' ||
            (statusFilter === 'ATIVO' && imovel.status === 'DISPONIVEL') ||
            imovel.status === statusFilter.toUpperCase();
        return matchesSearch && matchesStatus;
    });

    const ativosCount = (imoveis || []).filter(i => i.status === 'DISPONIVEL').length;
    const vendidosCount = (imoveis || []).filter(i => i.status === 'VENDIDO').length;

    return (
        <div className="meus-imoveis-container" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '80vh' }}>
            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-dark)', margin: 0 }}>Meus Imóveis</h2>
                    <p style={{ color: 'var(--text-light)', marginTop: '0.25rem' }}>Gerencie seu catálogo de propriedades e ofertas.</p>
                </div>
                <button
                    onClick={() => navigate('/imoveis/novo')}
                    className="btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', fontWeight: 'bold' }}
                >
                    <PlusCircle size={20} />
                    Novo Cadastro
                </button>
            </header>

            {/* Analytics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ backgroundColor: 'rgba(19, 91, 236, 0.05)', border: '1px solid rgba(19, 91, 236, 0.1)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ backgroundColor: 'var(--primary-color)', color: 'white', width: '3rem', height: '3rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Building size={24} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--primary-color)', letterSpacing: '0.05em', margin: 0 }}>Total de Unidades</p>
                        <p style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--text-dark)', margin: 0 }}>{imoveis.length}</p>
                    </div>
                </div>

                <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.1)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ backgroundColor: '#10b981', color: 'white', width: '3rem', height: '3rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: '#059669', letterSpacing: '0.05em', margin: 0 }}>Ativos no Site</p>
                        <p style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--text-dark)', margin: 0 }}>{ativosCount}</p>
                    </div>
                </div>

                <div style={{ backgroundColor: 'rgba(249, 115, 22, 0.05)', border: '1px solid rgba(249, 115, 22, 0.1)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ backgroundColor: 'var(--secondary-color)', color: 'white', width: '3rem', height: '3rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Tag size={24} />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: 'var(--secondary-color)', letterSpacing: '0.05em', margin: 0 }}>Vendidos</p>
                        <p style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--text-dark)', margin: 0 }}>{vendidosCount}</p>
                    </div>
                </div>
            </div>

            {/* Search and Filters */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ position: 'relative', gridColumn: 'span 2' }}>
                    <Search size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                        type="text"
                        placeholder="Buscar por nome do imóvel ou bairro..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', outline: 'none' }}
                    />
                </div>
                <div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: 'white', appearance: 'none' }}
                    >
                        <option>Todos os Status</option>
                        <option>Ativo</option>
                        <option>Pendente</option>
                        <option>Vendido</option>
                    </select>
                </div>
            </div>

            {/* Property Table */}
            <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--border-color)', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border-color)' }}>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: '#64748b' }}>Imóvel</th>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: '#64748b' }}>Localização</th>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: '#64748b' }}>Valor</th>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: '#64748b', textAlign: 'center' }}>Status</th>
                                <th style={{ padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: '#64748b', textAlign: 'right' }}>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>Carregando imóveis...</td>
                                </tr>
                            ) : filteredImoveis.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>Nenhum imóvel encontrado.</td>
                                </tr>
                            ) : (
                                filteredImoveis.map(imovel => {
                                    const capaUrl = imovel.fotos && imovel.fotos.length > 0
                                        ? imovel.fotos.find(f => f.principal)?.url || imovel.fotos[0].url
                                        : 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1073&q=80';

                                    let statusColor = '#10b981';
                                    let statusBg = 'rgba(16, 185, 129, 0.1)';
                                    if (imovel.status === 'PENDENTE') {
                                        statusColor = '#d97706';
                                        statusBg = 'rgba(245, 158, 11, 0.1)';
                                    } else if (imovel.status === 'VENDIDO') {
                                        statusColor = '#475569';
                                        statusBg = '#f1f5f9';
                                    }

                                    return (
                                        <tr key={imovel.id} style={{ borderBottom: '1px solid #f1f5f9' }} className="table-row-hover">
                                            <td style={{ padding: '1rem 1.5rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                    <div style={{
                                                        width: '3.5rem', height: '3.5rem', borderRadius: '0.5rem',
                                                        backgroundImage: `url('${capaUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center', flexShrink: 0
                                                    }}></div>
                                                    <div>
                                                        <p style={{ fontWeight: 'bold', color: 'var(--text-dark)', margin: 0 }}>{imovel.titulo}</p>
                                                        <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                            Ref: #{String(imovel.id).padStart(5, '0')}
                                                            <span style={{ margin: '0 0.25rem' }}>•</span>
                                                            <Heart size={14} color="#ef4444" fill="#ef4444" />
                                                            <span>{imovel._count?.favoritos || 0}</span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1rem 1.5rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#64748b' }}>
                                                    <MapPin size={16} />
                                                    <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>
                                                        {imovel.endereco ? `${imovel.endereco.bairro}, ${imovel.endereco.cidade}` : 'Endereço não cadastrado'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1rem 1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
                                                {formatCurrency(imovel.preco)}
                                            </td>
                                            <td style={{ padding: '1rem 1.5rem', textAlign: 'center' }}>
                                                <span style={{
                                                    padding: '0.25rem 0.75rem', backgroundColor: statusBg, color: statusColor,
                                                    fontSize: '0.75rem', fontWeight: 'bold', borderRadius: '9999px', display: 'inline-block'
                                                }}>
                                                    {imovel.status || 'ATIVO'}
                                                </span>
                                            </td>
                                            <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                                    <Link to={`/property/${imovel.id}`} style={{ padding: '0.5rem', color: '#94a3b8', borderRadius: '0.5rem', display: 'flex' }} className="action-btn view-btn">
                                                        <Eye size={20} />
                                                    </Link>
                                                    <Link to={`/imoveis/${imovel.id}/editar`} style={{ padding: '0.5rem', color: '#94a3b8', borderRadius: '0.5rem', display: 'flex', background: 'none', border: 'none', cursor: 'pointer' }} className="action-btn edit-btn">
                                                        <Edit size={20} />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <style>{`
                .table-row-hover:hover {
                    background-color: #f8fafc;
                }
                .action-btn { transition: all 0.2s; }
                .view-btn:hover { color: var(--primary-color) !important; background-color: rgba(19, 91, 236, 0.1); }
                .edit-btn:hover { color: var(--secondary-color) !important; background-color: rgba(249, 115, 22, 0.1); }
                @media (max-width: 768px) {
                    .meus-imoveis-container > div:nth-child(2) {
                        grid-template-columns: 1fr !important;
                    }
                    .meus-imoveis-container > div:nth-child(3) {
                        grid-template-columns: 1fr !important;
                    }
                    .meus-imoveis-container > div:nth-child(3) > div:first-child {
                        grid-column: span 1 !important;
                    }
                }
            `}</style>
        </div>
    );
}
