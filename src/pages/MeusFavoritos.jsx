import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Bed, Bath, Square, Car, ArrowLeft, Trash2 } from 'lucide-react';

export default function MeusFavoritos() {
    const { user, token } = useAuth();
    const [favoritos, setFavoritos] = useState([]);
    const [loading, setLoading] = useState(true);

    const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';

    useEffect(() => {
        fetchFavoritos();
    }, [user, token]);

    const fetchFavoritos = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/favoritos`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setFavoritos(data);
            }
        } catch (error) {
            console.error("Erro ao carregar favoritos:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveFavorite = async (imovel_id) => {
        try {
            const res = await fetch(`${apiBaseUrl}/favoritos/${imovel_id}/toggle`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                // Remove visualmente da lista sem recarregar da API
                setFavoritos(favoritos.filter(fav => fav.imovel.id !== imovel_id));
            }
        } catch (error) {
            console.error("Erro ao remover favorito:", error);
        }
    };

    const formatCurrency = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

    if (loading) {
        return <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>Carregando seus imóveis favoritos...</div>;
    }

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: 'calc(100vh - 200px)', padding: '4rem 0' }}>
            <div className="container">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                    <div>
                        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', textDecoration: 'none', marginBottom: '1rem', fontWeight: '500' }}>
                            <ArrowLeft size={16} /> Voltar ao Início
                        </Link>
                        <h1 style={{ fontSize: '2rem', color: '#1e293b' }}>Imóveis Favoritos</h1>
                        <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Os imóveis que você mais gostou salvos em um só lugar.</p>
                    </div>
                </div>

                {favoritos.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px dashed #cbd5e1' }}>
                        <Heart size={48} color="#cbd5e1" style={{ margin: '0 auto 1rem auto' }} />
                        <h3 style={{ color: '#475569', marginBottom: '1rem' }}>Sua lista está vazia</h3>
                        <p style={{ color: '#64748b', marginBottom: '2rem' }}>Você ainda não salvou nenhum imóvel. Navegue pelas opções disponíveis e clique no coração para adicionar aqui.</p>
                        <Link to="/comprar" className="btn-primary" style={{ textDecoration: 'none' }}>Buscar Imóveis</Link>
                    </div>
                ) : (
                    <div className="property-grid">
                        {favoritos.map((fav) => {
                            const property = fav.imovel;
                            let capaUrl = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1073&q=80';
                            if (property.fotos && property.fotos.length > 0) {
                                const fotoPrincipal = property.fotos.find(f => f.principal);
                                capaUrl = fotoPrincipal ? fotoPrincipal.url : property.fotos[0].url;
                            }

                            const enderecoFormat = property.endereco
                                ? `${property.endereco.bairro || 'Bairro Não Informado'} - ${property.endereco.cidade || 'Cidade Não Informada'}`
                                : 'Endereço não informado';

                            return (
                                <div className="property-card" key={fav.id}>
                                    <Link to={`/property/${property.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                        <div className="property-image">
                                            <img src={capaUrl} alt={property.titulo} />
                                            <span className="badge-featured">{property.finalidade}</span>
                                        </div>

                                        <div className="property-details">
                                            <div className="property-price-row">
                                                <span className="property-price">{formatCurrency(property.preco)}</span>
                                                <span className="badge-sale">{property.tipo}</span>
                                            </div>

                                            <h3 className="property-title" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{property.titulo}</h3>

                                            <div className="property-location">
                                                <MapPin size={16} />
                                                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{enderecoFormat}</span>
                                            </div>

                                            <div className="property-features">
                                                <div className="feature"><Bed size={16} /><span>{property.quartos}</span></div>
                                                <div className="feature"><Bath size={16} /><span>{property.banheiros}</span></div>
                                                <div className="feature"><Car size={16} /><span>{property.vagas_garagem_coberta + property.vagas_garagem_descoberta}</span></div>
                                                <div className="feature"><Square size={16} /><span>{property.area_total || property.area_util || 0}m²</span></div>
                                            </div>
                                        </div>
                                    </Link>
                                    <div style={{ padding: '0 1rem 1rem 1rem' }}>
                                        <button
                                            onClick={(e) => { e.preventDefault(); handleRemoveFavorite(property.id); }}
                                            style={{ width: '100%', padding: '0.75rem', backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: '600', transition: 'background-color 0.2s' }}
                                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fca5a5'}
                                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'}
                                        >
                                            <Trash2 size={18} /> Remover dos Favoritos
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
