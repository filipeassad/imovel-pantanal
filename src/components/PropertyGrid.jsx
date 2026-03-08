import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Bed, Bath, Square, Car, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export default function PropertyGrid({ filters, titulo }) {
    const [properties, setProperties] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [sort, setSort] = useState('recentes'); // Novo Estado de Ordenação
    const limit = 9;
    const { user, token } = useAuth(); // Hook de autenticação

    // Busca os favoritos reais do usuário logged in
    useEffect(() => {
        const fetchFavorites = async () => {
            if (!user) {
                setFavorites([]);
                return;
            }
            try {
                const response = await fetch(`${apiBaseUrl}/favoritos`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setFavorites(data.map(fav => fav.imovel_id));
                }
            } catch (error) {
                console.error("Erro ao buscar favoritos:", error);
            }
        };
        fetchFavorites();
    }, [user, token]);

    // Quando os filtros ou a ordenação mudam, volta para a página 1 e busca
    useEffect(() => {
        setPage(1);
        fetchProperties(1, filters, sort);
    }, [filters, sort]);

    // Quando a página muda (mas os filtros/ordenação não), busca a página atual
    useEffect(() => {
        fetchProperties(page, filters, sort);
    }, [page]);

    const fetchProperties = async (currentPage, currentFilters, currentSort) => {
        setLoading(true);
        try {
            // Constrói os Query Params baseados nos filtros preenchidos
            const params = new URLSearchParams({
                page: currentPage,
                limit: limit
            });

            if (currentFilters) {
                if (currentFilters.cidade) params.append('cidade', currentFilters.cidade);
                if (currentFilters.bairro) params.append('bairro', currentFilters.bairro);
                if (currentFilters.tipo) params.append('tipo', currentFilters.tipo);
                if (currentFilters.preco_min) params.append('preco_min', currentFilters.preco_min);
                if (currentFilters.preco_max) params.append('preco_max', currentFilters.preco_max);
                if (currentFilters.area_min) params.append('area_min', currentFilters.area_min);
                if (currentFilters.area_max) params.append('area_max', currentFilters.area_max);
                if (currentFilters.quartos) params.append('quartos', currentFilters.quartos);
                if (currentFilters.suites) params.append('suites', currentFilters.suites);
                if (currentFilters.vagas) params.append('vagas', currentFilters.vagas);
                if (currentFilters.piscina) params.append('piscina', 'true');
                if (currentFilters.jardim) params.append('jardim', 'true');
                if (currentFilters.corretor_id) params.append('corretor_id', currentFilters.corretor_id);
                if (currentFilters.finalidade) params.append('finalidade', currentFilters.finalidade);
            }

            if (currentSort) params.append('sort', currentSort);

            const response = await fetch(`${apiBaseUrl}/imoveis?${params.toString()}`);
            if (!response.ok) throw new Error('Erro ao buscar imóveis');
            const result = await response.json();

            // Tratando compatibilidade com o backend sem ou com paginação alterada
            if (result.data) {
                setProperties(result.data);
                setTotalPages(result.totalPages || 1);
            } else if (Array.isArray(result)) {
                setProperties(result);
            }
        } catch (error) {
            console.error("Erro ao carregar propriedades:", error);
        } finally {
            setLoading(false);
        }
    };

    const toggleFavorite = async (id) => {
        if (!user) {
            alert("Você precisa estar logado para favoritar um imóvel.");
            return;
        }

        try {
            const response = await fetch(`${apiBaseUrl}/favoritos/${id}/toggle`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                const result = await response.json();
                if (result.favoritado) {
                    setFavorites([...favorites, id]);
                } else {
                    setFavorites(favorites.filter(favId => favId !== id));
                }
            }
        } catch (error) {
            console.error("Erro ao favoritar:", error);
        }
    };

    const formatCurrency = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setPage(newPage);
            // Opcional: Rolar para o topo da grid quando trocar de pagina
            window.scrollTo({ top: document.querySelector('.property-grid')?.offsetTop - 100, behavior: 'smooth' });
        }
    };

    return (
        <div>
            <div className="properties-header">
                <h2>{titulo || 'Imóveis Disponíveis'}</h2>
                <div className="sort-by">
                    <span>Ordenar por:</span>
                    <select value={sort} onChange={(e) => setSort(e.target.value)}>
                        <option value="recentes">Mais Recentes</option>
                        <option value="preco_asc">Preço: Menor para Maior</option>
                        <option value="preco_desc">Preço: Maior para Menor</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: '#64748b' }}>
                    Carregando imóveis...
                </div>
            ) : properties.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 0', color: '#64748b' }}>
                    Nenhum imóvel disponível no momento.
                </div>
            ) : (
                <>
                    <div className="property-grid">
                        {properties.map((property) => {
                            // Encontrar foto de capa
                            let capaUrl = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1073&q=80';
                            if (property.fotos && property.fotos.length > 0) {
                                const fotoPrincipal = property.fotos.find(f => f.principal);
                                if (fotoPrincipal) capaUrl = fotoPrincipal.url;
                                else capaUrl = property.fotos[0].url;
                            }

                            const enderecoFormat = property.endereco
                                ? `${property.endereco.bairro || 'Bairro Não Informado'} - ${property.endereco.cidade || 'Cidade Não Informada'}`
                                : 'Endereço não informado';

                            return (
                                <Link to={`/property/${property.id}`} className="property-card" key={property.id}>
                                    <div className="property-image">
                                        <img src={capaUrl} alt={property.titulo} />
                                        <span className="badge-featured">{property.finalidade}</span>
                                        <button
                                            className={`btn-favorite ${favorites.includes(property.id) ? 'active' : ''}`}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                toggleFavorite(property.id);
                                            }}
                                        >
                                            <Heart size={18} fill={favorites.includes(property.id) ? 'currentColor' : 'none'} />
                                        </button>
                                    </div>

                                    <div className="property-details">
                                        <div className="property-price-row">
                                            <span className="property-price">{formatCurrency(property.preco)}</span>
                                            <span className="badge-sale">{property.tipo}</span>
                                        </div>

                                        <h3 className="property-title">{property.titulo}</h3>

                                        <div className="property-address">
                                            <MapPin size={14} />
                                            <span>{enderecoFormat}</span>
                                        </div>

                                        <div className="property-meta">
                                            <div className="meta-item" title="Favoritos">
                                                <Heart size={16} className="icon" color="#ef4444" />
                                                <span>{property._count?.favoritos || 0}</span>
                                            </div>
                                            <div className="meta-item" title="Quartos">
                                                <Bed size={16} className="icon" />
                                                <span>{property.quartos || 0}</span>
                                            </div>
                                            <div className="meta-item" title="Banheiros">
                                                <Bath size={16} className="icon" />
                                                <span>{property.banheiros || 0}</span>
                                            </div>
                                            <div className="meta-item" title="Vagas">
                                                <Car size={16} className="icon" />
                                                <span>{(property.vagas_garagem_coberta || 0) + (property.vagas_garagem_descoberta || 0)}</span>
                                            </div>
                                            <div className="meta-item" title="Área Total">
                                                <Square size={16} className="icon" />
                                                <span>{property.area_total || property.area_util || '--'} m²</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    {/* Paginação */}
                    {totalPages > 1 && (
                        <div className="pagination">
                            <button
                                className="btn-page"
                                onClick={() => handlePageChange(page - 1)}
                                disabled={page === 1}
                                style={{ opacity: page === 1 ? 0.5 : 1, cursor: page === 1 ? 'not-allowed' : 'pointer' }}
                            >
                                &lt;
                            </button>

                            {[...Array(totalPages)].map((_, index) => {
                                const num = index + 1;
                                return (
                                    <button
                                        key={num}
                                        className={`btn-page ${page === num ? 'active' : ''}`}
                                        onClick={() => handlePageChange(num)}
                                    >
                                        {num}
                                    </button>
                                );
                            })}

                            <button
                                className="btn-page"
                                onClick={() => handlePageChange(page + 1)}
                                disabled={page === totalPages}
                                style={{ opacity: page === totalPages ? 0.5 : 1, cursor: page === totalPages ? 'not-allowed' : 'pointer' }}
                            >
                                &gt;
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
