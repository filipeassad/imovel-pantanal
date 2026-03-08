import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Share2, Heart, MapPin, Square, Bed, Bath, Car, TrendingUp, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PropertyDetails() {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Gallery Modal State
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Favorites State
    const { user, token } = useAuth();
    const [isFavorito, setIsFavorito] = useState(false);
    const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';

    // Fechar modal com tecla ESC
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setIsGalleryOpen(false);
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
        };
        if (isGalleryOpen) window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isGalleryOpen, currentImageIndex]);

    useEffect(() => {
        fetchProperty();
    }, [id]);

    const fetchProperty = async () => {
        try {
            setLoading(true);
            const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';
            const res = await fetch(`${apiBaseUrl}/imoveis/${id}`);
            if (!res.ok) throw new Error("Imóvel não encontrado");
            const data = await res.json();
            setProperty(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Busca se é favorito logo apos carregar o id
    useEffect(() => {
        const checkFavorite = async () => {
            if (!user) return;
            try {
                const response = await fetch(`${apiBaseUrl}/favoritos`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    const favIds = data.map(fav => fav.imovel_id);
                    setIsFavorito(favIds.includes(parseInt(id)));
                }
            } catch (err) {
                console.error("Erro ao verificar favorito:", err);
            }
        };
        checkFavorite();
    }, [id, user, token]);

    const handleToggleFavorite = async () => {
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
                setIsFavorito(result.favoritado);
            }
        } catch (error) {
            console.error("Erro ao favoritar:", error);
        }
    };

    if (loading) {
        return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Carregando detalhes do imóvel...</div>;
    }

    if (error || !property) {
        return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>{error || 'Imóvel não encontrado.'} <br /><br /><Link to="/" style={{ color: 'var(--primary-color)' }}>Voltar para a página inicial</Link></div>;
    }

    // Processar Imagens
    let sortedFotos = [];
    if (property.fotos && property.fotos.length > 0) {
        sortedFotos = [...property.fotos].sort((a, b) => a.ordem - b.ordem);
    }

    // Se não houver fotos, crie um array fallback
    const fillerUrl = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22200%22%20height%3D%22200%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22200%22%20height%3D%22200%22%20fill%3D%22%23e2e8f0%22%2F%3E%3C%2Fsvg%3E';

    if (sortedFotos.length === 0) {
        sortedFotos = [
            { id: 'fallback', url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1073&q=80', principal: true }
        ];
    }

    const principalUrl = sortedFotos.find(f => f.principal)?.url || sortedFotos[0]?.url;

    // As 4 primeiras fotos DEPOIS da principal
    const extraFotos = sortedFotos.filter(f => f.url !== principalUrl).slice(0, 4);

    // Montar os textos e moedas
    const formatCurrency = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val || 0);
    const formatedAddress = property.endereco ? `${property.endereco.logradouro || ''}, ${property.endereco.numero || 'S/N'} - ${property.endereco.bairro || ''}, ${property.endereco.cidade || ''}` : 'Endereço não informado';

    // Calculo do overlay
    const extraFotosCountExibido = extraFotos.length;
    // +1 da principal = total exibido. Sobraram imagens fora dessas 5?
    const fotosUsadasParaExibicao = extraFotosCountExibido + 1;
    const numExtras = sortedFotos.length > fotosUsadasParaExibicao ? sortedFotos.length - fotosUsadasParaExibicao : 0;

    // Gallery Modal Handlers
    const openGallery = (index) => {
        setCurrentImageIndex(index);
        setIsGalleryOpen(true);
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % sortedFotos.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? sortedFotos.length - 1 : prev - 1));
    };

    return (
        <div className="details-page">
            <div className="container">
                {/* Navigation Breadcrumb/Action Header */}
                <div className="details-nav">
                    <Link to="/" className="back-link">← Voltar aos Listados</Link>
                    <div className="details-actions">
                        <button className="btn-icon-light"><Share2 size={20} /></button>
                        <button
                            className={`btn-icon-light ${isFavorito ? 'active' : ''}`}
                            onClick={handleToggleFavorite}
                            style={{ color: isFavorito ? '#dc2626' : 'inherit' }}
                        >
                            <Heart size={20} fill={isFavorito ? '#dc2626' : 'none'} />
                        </button>
                    </div>
                </div>

                {/* Image Grid */}
                <div className="gallery-grid">
                    <div className="main-image" onClick={() => openGallery(sortedFotos.findIndex(f => f.url === principalUrl))}>
                        <img src={principalUrl} alt="Vista Principal do Imóvel" style={{ cursor: 'pointer' }} />
                    </div>
                    <div className="side-images">
                        {extraFotos[0] ? <img src={extraFotos[0].url} alt="Interior do Imóvel" onClick={() => openGallery(sortedFotos.findIndex(f => f.url === extraFotos[0].url))} style={{ cursor: 'pointer' }} /> : <img src={fillerUrl} alt="Vazio" />}
                        {extraFotos[1] ? <img src={extraFotos[1].url} alt="Interior do Imóvel" onClick={() => openGallery(sortedFotos.findIndex(f => f.url === extraFotos[1].url))} style={{ cursor: 'pointer' }} /> : <img src={fillerUrl} alt="Vazio" />}
                        {extraFotos[2] ? <img src={extraFotos[2].url} alt="Interior do Imóvel" onClick={() => openGallery(sortedFotos.findIndex(f => f.url === extraFotos[2].url))} style={{ cursor: 'pointer' }} /> : <img src={fillerUrl} alt="Vazio" />}

                        <div className="image-overlay-container" onClick={() => extraFotos[3] ? openGallery(sortedFotos.findIndex(f => f.url === extraFotos[3].url)) : null} style={{ cursor: extraFotos[3] ? 'pointer' : 'default' }}>
                            {extraFotos[3] ? <img src={extraFotos[3].url} alt="Interior" /> : <img src={fillerUrl} alt="Vazio" />}
                            {numExtras > 0 && <div className="overlay-text">+{numExtras} fotos</div>}
                        </div>
                    </div>
                </div>

                <div className="details-content-grid">
                    {/* Main Info */}
                    <div className="main-info">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                            <h1 className="details-title">{property.titulo}</h1>
                            <span style={{ fontSize: '1rem', fontWeight: 'bold', backgroundColor: 'var(--primary-color)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '1rem' }}>
                                A {property.finalidade}
                            </span>
                        </div>

                        <div className="details-address">
                            <MapPin size={18} className="icon" />
                            <span>{formatedAddress}</span>
                        </div>

                        {/* Highlights */}
                        <div className="highlights-row">
                            <div className="highlight-item">
                                <Square size={24} className="icon" />
                                <span className="label">ÁREA TOTAL</span>
                                <span className="value">{property.area_total || '--'} m²</span>
                            </div>
                            <div className="highlight-item">
                                <Bed size={24} className="icon" />
                                <span className="label">QUARTOS</span>
                                <span className="value">{property.quartos || '--'} Quartos</span>
                            </div>
                            <div className="highlight-item">
                                <Bath size={24} className="icon" />
                                <span className="label">BANHEIROS</span>
                                <span className="value">{property.banheiros || '--'} Banh.</span>
                            </div>
                            <div className="highlight-item">
                                <Car size={24} className="icon" />
                                <span className="label">VAGAS</span>
                                <span className="value">{(property.vagas_garagem_coberta + property.vagas_garagem_descoberta) || '--'} Vagas</span>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="description-section">
                            <h2>Sobre este imóvel</h2>
                            {(property.descricao || '').split('\n').filter(p => p.trim()).map((para, i) => (
                                <p key={i}>{para}</p>
                            ))}
                        </div>

                        {/* Comodidades e Infraestrutura (Diferencial) */}
                        <div className="description-section">
                            <h2>O que tem na propriedade</h2>
                            <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                                {property.suites > 0 && <li>✔ {property.suites} Suíte{property.suites > 1 && 's'} inclusa{property.suites > 1 && 's'}</li>}
                                {property.area_util && <li>✔ {property.area_util}m² de Área Útil construída</li>}
                                {property.muro && <li>✔ Imóvel Murado e Protegido</li>}
                                {property.asfaltado && <li>✔ Rua com Asfalto</li>}
                                {property.portao_eletronico && <li>✔ Portão Eletrônico Instalado</li>}
                                {property.piscina && <li>✔ Piscina de Lazer</li>}
                                {property.churrasqueira && <li>✔ Espaço com Churrasqueira</li>}
                                {property.aceita_financiamento && <li>💳 Proprietário Aceita Financiamento</li>}
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="sidebar">
                        {/* Contact Card */}
                        <div className="contact-card card">
                            <div className="price-info">
                                <span className="label">Preço da {property.finalidade?.toLowerCase() || 'negociação'}</span>
                                <span className="price">{formatCurrency(property.preco)}</span>
                                <span className="sub-label">Est. Visualizações do Imóvel: 👀 {property.visualizacoes} </span>
                            </div>

                            {property.corretor && (
                                <div className="agent-info">
                                    <div style={{
                                        width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#e2e8f0',
                                        backgroundImage: property.corretor.foto?.url ? `url('${property.corretor.foto.url}')` : 'none',
                                        backgroundSize: 'cover', backgroundPosition: 'center', flexShrink: 0
                                    }}>
                                        {!property.corretor.foto?.url && <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: '#94a3b8' }}>{property.corretor.nome?.[0] || 'C'}</div>}
                                    </div>
                                    <div className="agent-details">
                                        <h4>{property.corretor.nome}</h4>
                                        <span>Corretor Certificado</span>
                                        <div className="stars">CRECI Verificado ✔</div>
                                    </div>
                                </div>
                            )}

                            <form className="contact-form" onSubmit={(e) => {
                                e.preventDefault();
                                if (!property.corretor?.whatsapp) {
                                    alert('O corretor não registrou um número de WhatsApp.');
                                    return;
                                }
                                const wpp = property.corretor.whatsapp.replace(/\D/g, ''); // Limpa caracteres
                                const msg = encodeURI(`Olá, ${property.corretor.nome}! Tenho interesse no seu imóvel "${property.titulo}" que vi no site Imóveis Pantanal por ${formatCurrency(property.preco)}.`);
                                window.open(`https://wa.me/55${wpp}?text=${msg}`, '_blank');
                            }}>
                                <button type="submit" className="btn-primary full-width" style={{ backgroundColor: '#25D366', marginTop: '1rem', border: '1px solid #20B058' }}>
                                    Entrar em Contato no WhatsApp
                                </button>
                                {property.corretor?.email && (
                                    <button type="button" className="btn-secondary-light full-width" onClick={() => window.open(`mailto:${property.corretor.email}`)}>
                                        Mandar E-mail
                                    </button>
                                )}
                            </form>
                        </div>

                        {/* Market Analysis Card */}
                        <div className="market-card card" style={{ marginTop: '2rem' }}>
                            <div className="card-header">
                                <TrendingUp size={20} className="icon" />
                                <h3>Informações Adicionais</h3>
                            </div>
                            <p>As informações descritas acima sobre este imóvel do tipo **{property.tipo}** podem sofrer alterações sem aviso prévio. Recomendamos o agendamento de uma visita formal diretamente com o corretor responsável.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal de Galeria em Tela Cheia */}
            {isGalleryOpen && (
                <div className="gallery-modal-overlay">
                    <button className="gallery-close-btn" onClick={() => setIsGalleryOpen(false)}>
                        <X size={32} color="white" />
                    </button>

                    <button className="gallery-nav-btn left" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
                        <ChevronLeft size={48} color="white" />
                    </button>

                    <div className="gallery-main-view" onClick={(e) => e.stopPropagation()}>
                        <img src={sortedFotos[currentImageIndex]?.url} alt={`Visualização da foto ${currentImageIndex + 1}`} />
                        <div className="gallery-counter">
                            {currentImageIndex + 1} / {sortedFotos.length}
                        </div>
                    </div>

                    <button className="gallery-nav-btn right" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
                        <ChevronRight size={48} color="white" />
                    </button>

                    <div className="gallery-thumbnails">
                        {sortedFotos.map((foto, index) => (
                            <div
                                key={index}
                                className={`thumbnail-item ${index === currentImageIndex ? 'active' : ''}`}
                                onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(index); }}
                            >
                                <img src={foto.url} alt={`Miniatura ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
