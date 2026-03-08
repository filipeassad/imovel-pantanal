import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Building, MapPin, DollarSign, BedDouble, CheckCircle2, Image as ImageIcon, Plus, X, Star, GripVertical } from 'lucide-react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, rectSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const bairrosLadario = ["Almirante Tamandaré", "Alta Floresta", "Boa Esperança", "Centro", "Cohab", "Mangueiral", "Mista", "Nova Aliança", "Nova Ladário", "Potiguar", "Santo Antônio", "Seac"];
const bairrosCorumba = ["Aeroporto", "Arthur Marinho", "Beira Rio", "Centro", "Centro América", "Cervejaria", "Cravo Vermelho", "Cristo Redentor", "Dom Bosco", "Generoso", "Guanã", "Guatós", "Industrial", "Jardim dos Estados", "Maria Leite", "Nação Guató", "Nossa Senhora de Fátima", "Nova Corumbá", "Padre Ernesto Sassida", "Popular Nova", "Popular Velha", "Universitário", "Vila Mamona"];

function SortablePhoto({ foto, onRemove, onSetPrincipal }) {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: foto.id });
    const style = { transform: CSS.Transform.toString(transform), transition, zIndex: transform ? 999 : 1 };

    return (
        <div ref={setNodeRef} style={style} className={`photo-preview-item ${foto.principal ? 'principal-photo' : ''}`}>
            <div className="dnd-handle" {...attributes} {...listeners}>
                <GripVertical size={20} color="white" />
            </div>
            {foto.principal && <div className="principal-badge"><Star size={12} fill="gold" color="gold" /> Capa</div>}
            <img src={foto.url} alt="Imóvel preview" />
            <div className="photo-actions">
                <button type="button" onClick={() => onSetPrincipal(foto.id)} title="Definir como Capa" className="star-btn" style={{ padding: '0px' }}>
                    <Star size={16} fill={foto.principal ? "gold" : "transparent"} color={foto.principal ? "gold" : "white"} />
                </button>
                <button type="button" onClick={() => onRemove(foto.id)} title="Remover" className="remove-photo-btn" style={{ position: 'relative', top: 0, right: 0, padding: '4px' }}>
                    <X size={16} color="white" strokeWidth={3} />
                </button>
            </div>
        </div>
    );
}

export default function CadastroImovel() {
    const { token, user } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [fotosPreviews, setFotosPreviews] = useState([]);
    const [fotosDeletadas, setFotosDeletadas] = useState([]);

    const [formData, setFormData] = useState({
        titulo: '',
        descricao: '',
        tipo: 'CASA',
        finalidade: 'VENDA',
        preco: '',
        area_total: '',
        area_util: '',
        quartos: 0,
        suites: 0,
        banheiros: 0,
        vagas_garagem_coberta: 0,
        vagas_garagem_descoberta: 0,
        status: 'DISPONIVEL',
        // Comodidades
        aceita_financiamento: false,
        muro: false,
        churrasqueira: false,
        piscina: false,
        asfaltado: false,
        portao_eletronico: false,
        // Endereço (Optional based on backend, but let's send it)
        logradouro: '',
        numero: '',
        complemento: '',
        bairro: '',
        cidade: '',
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => {
            const isCityChange = name === 'cidade';
            return {
                ...prev,
                [name]: type === 'checkbox' ? checked : value,
                ...(isCityChange ? { bairro: '' } : {})
            };
        });
    };

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    useEffect(() => {
        if (isEditMode && id) {
            fetchImovel();
        }
    }, [id]);

    const fetchImovel = async () => {
        try {
            setLoading(true);
            const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';
            const res = await fetch(`${apiBaseUrl}/imoveis/${id}`);
            if (!res.ok) throw new Error("Erro ao buscar imóvel");
            const data = await res.json();

            setFormData({
                titulo: data.titulo || '',
                descricao: data.descricao || '',
                tipo: data.tipo || 'CASA',
                finalidade: data.finalidade || 'VENDA',
                preco: data.preco || '',
                area_total: data.area_total || '',
                area_util: data.area_util || '',
                quartos: data.quartos || 0,
                suites: data.suites || 0,
                banheiros: data.banheiros || 0,
                vagas_garagem_coberta: data.vagas_garagem_coberta || 0,
                vagas_garagem_descoberta: data.vagas_garagem_descoberta || 0,
                status: data.status || 'DISPONIVEL',
                aceita_financiamento: !!data.aceita_financiamento,
                muro: !!data.muro,
                churrasqueira: !!data.churrasqueira,
                piscina: !!data.piscina,
                asfaltado: !!data.asfaltado,
                portao_eletronico: !!data.portao_eletronico,
                logradouro: data.endereco ? data.endereco.logradouro : '',
                numero: data.endereco ? data.endereco.numero : '',
                complemento: data.endereco ? data.endereco.complemento : '',
                bairro: data.endereco ? data.endereco.bairro : '',
                cidade: data.endereco ? data.endereco.cidade : '',
            });

            if (data.fotos && data.fotos.length > 0) {
                const fetchedFotos = data.fotos.map(f => ({
                    id: String(f.id),
                    url: f.url,
                    isNew: false,
                    principal: f.principal,
                    ordem: f.ordem,
                    dbId: f.id
                }));
                fetchedFotos.sort((a, b) => a.ordem - b.ordem);
                setFotosPreviews(fetchedFotos);
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Imóvel não encontrado. ' + error.message });
        } finally {
            setLoading(false);
        }
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            setFotosPreviews((items) => {
                const oldIndex = items.findIndex((i) => i.id === active.id);
                const newIndex = items.findIndex((i) => i.id === over.id);

                // Retorna o array na nova ordem
                const newOrderItems = arrayMove(items, oldIndex, newIndex);

                // Força a atualização da propriedade "ordem" em cada item
                return newOrderItems.map((item, index) => ({
                    ...item,
                    ordem: index
                }));
            });
        }
    };

    const handleSetPrincipal = (idSet) => {
        setFotosPreviews(prev => prev.map(foto => ({
            ...foto,
            principal: foto.id === idSet
        })));
    };

    const handleFotoSelect = (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        const newPreviews = files.map((file, index) => {
            const tempId = Math.random().toString(36).substring(7);
            return {
                file,
                id: tempId,
                url: URL.createObjectURL(file),
                isNew: true,
                principal: false,
                ordem: 999
            };
        });

        setFotosPreviews(prev => {
            const hasPrincipal = prev.some(f => f.principal);
            const newList = [...prev, ...newPreviews];
            if (!hasPrincipal && newList.length > 0) {
                newList[0].principal = true;
            }
            return newList;
        });

        e.target.value = null;
    };

    const handleRemoveFoto = (idToRemove) => {
        setFotosPreviews(prev => {
            const fotoToRemove = prev.find(foto => foto.id === idToRemove);
            if (fotoToRemove?.url && fotoToRemove.isNew) URL.revokeObjectURL(fotoToRemove.url);

            if (fotoToRemove && !fotoToRemove.isNew) {
                setFotosDeletadas(old => [...old, fotoToRemove.dbId]);
            }
            return prev.filter(foto => foto.id !== idToRemove);
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';

            const imovelPayload = {
                titulo: formData.titulo,
                descricao: formData.descricao,
                tipo: formData.tipo,
                finalidade: formData.finalidade,
                preco: Number(formData.preco || 0),
                area_total: formData.area_total ? Number(formData.area_total) : null,
                area_util: formData.area_util ? Number(formData.area_util) : null,
                quartos: Number(formData.quartos),
                suites: Number(formData.suites),
                banheiros: Number(formData.banheiros),
                vagas_garagem_coberta: Number(formData.vagas_garagem_coberta),
                vagas_garagem_descoberta: Number(formData.vagas_garagem_descoberta),
                status: formData.status,
                aceita_financiamento: formData.aceita_financiamento,
                muro: formData.muro,
                churrasqueira: formData.churrasqueira,
                piscina: formData.piscina,
                asfaltado: formData.asfaltado,
                portao_eletronico: formData.portao_eletronico,
                corretor_id: user?.id,
            };

            const method = isEditMode ? 'PUT' : 'POST';
            const endpoint = isEditMode ? `${apiBaseUrl}/imoveis/${id}` : `${apiBaseUrl}/imoveis`;

            const imovelResponse = await fetch(endpoint, {
                method,
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(imovelPayload)
            });

            if (!imovelResponse.ok) throw new Error('Erro ao salvar imóvel principal');

            const imovelData = await imovelResponse.json();
            const imovelId = isEditMode ? id : imovelData.id;

            // 2. Salvar Endereço
            if (formData.cidade) {
                const enderecoPayload = {
                    logradouro: formData.logradouro,
                    numero: formData.numero,
                    complemento: formData.complemento,
                    bairro: formData.bairro,
                    cidade: formData.cidade
                };

                const enderecoResponse = await fetch(`${apiBaseUrl}/imoveis/${imovelId}/endereco`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify(enderecoPayload)
                });
                if (!enderecoResponse.ok) throw new Error('Erro ao salvar o endereço.');
            }

            // 3. Gestão de Imagens
            // A) Deletar imagens removidas
            if (isEditMode && fotosDeletadas.length > 0) {
                await Promise.all(fotosDeletadas.map(delId =>
                    fetch(`${apiBaseUrl}/imoveis/${imovelId}/fotos/${delId}`, {
                        method: 'DELETE',
                        headers: { 'Authorization': `Bearer ${token}` }
                    })
                ));
            }

            // B) Fazer upload das imagens novas
            const newFotos = fotosPreviews.filter(f => f.isNew);
            let finalOrderList = [...fotosPreviews];

            if (newFotos.length > 0) {
                const fotosFormData = new FormData();
                newFotos.forEach(foto => fotosFormData.append('fotos', foto.file));

                const uploadResp = await fetch(`${apiBaseUrl}/imoveis/${imovelId}/fotos`, {
                    method: 'POST',
                    headers: { 'Authorization': `Bearer ${token}` },
                    body: fotosFormData
                });

                if (!uploadResp.ok) throw new Error('Erro ao fazer upload de imagens novas.');

                // Fetch again to receive the newly given DB IDs
                const newSavedDbPhotos = await uploadResp.json();

                let newPhotoIndex = 0;
                finalOrderList = finalOrderList.map(f => {
                    if (f.isNew) {
                        const saved = newSavedDbPhotos[newPhotoIndex++];
                        return { ...f, dbId: saved.id };
                    }
                    return f;
                });
            }

            // C) Reordenar no Backend
            if (finalOrderList.length > 0) {
                const reorderPayload = finalOrderList.map((f, index) => ({
                    id: f.dbId,
                    ordem: index,
                    principal: Boolean(f.principal)
                }));

                const reorderResp = await fetch(`${apiBaseUrl}/imoveis/${imovelId}/fotos/reorder`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify(reorderPayload)
                });

                if (!reorderResp.ok) throw new Error('Erro ao salvar ordenação da galeria.');
            }

            setMessage({ type: 'success', text: isEditMode ? 'Alterações salvas com sucesso!' : 'Imóvel cadastrado com sucesso!' });
            setTimeout(() => {
                navigate('/meus-imoveis');
            }, 800);

        } catch (error) {
            setMessage({ type: 'error', text: error.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="cadastro-imovel-page">
            <div className="cadastro-header">
                <div>
                    <h2>{isEditMode ? 'Editar Imóvel' : 'Cadastro de Imóvel'}</h2>
                    <p>{isEditMode ? 'Atualize as informações detalhadas do imóvel e ajuste a galeria de fotos.' : 'Preencha as informações detalhadas para disponibilizar o imóvel no sistema.'}</p>
                </div>
                <div className="cadastro-actions-top">
                    <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Cancelar</button>
                    <button type="button" className="btn-primary flex-items" onClick={handleSubmit} disabled={loading}>
                        <CheckCircle2 size={20} />
                        {loading ? 'Salvando...' : (isEditMode ? 'Salvar Alterações' : 'Salvar Imóvel')}
                    </button>
                </div>
            </div>

            {message.text && (
                <div className={`message-banner ${message.type === 'success' ? 'message-success' : 'message-error'}`} style={{ marginBottom: '1.5rem' }}>
                    {message.text}
                </div>
            )}

            <form className="cadastro-form-grid" onSubmit={handleSubmit}>
                {/* Coluna Esquerda: Sessões Principais */}
                <div className="cadastro-form-main">

                    {/* 1. Informações Básicas */}
                    <div className="cadastro-section">
                        <div className="section-title">
                            <Building size={24} color="var(--primary-color)" />
                            <h3>1. Informações Básicas</h3>
                        </div>
                        <div className="grid-2-cols">
                            <div className="col-span-2">
                                <label>Título do Anúncio</label>
                                <input type="text" name="titulo" value={formData.titulo} onChange={handleChange} required placeholder="Ex: Casa de Luxo com Piscina no Alphaville" />
                            </div>
                            <div className="col-span-2">
                                <label>Descrição Detalhada</label>
                                <textarea name="descricao" value={formData.descricao} onChange={handleChange} required rows={4} placeholder="Descreva os diferenciais, localização e acabamentos..."></textarea>
                            </div>
                            <div>
                                <label>Tipo de Imóvel</label>
                                <select name="tipo" value={formData.tipo} onChange={handleChange}>
                                    <option value="CASA">Casa</option>
                                    <option value="APTO">Apartamento</option>
                                    <option value="FAZENDA">Fazenda</option>
                                    <option value="TERRENO">Terreno</option>
                                    <option value="RANCHO">Rancho</option>
                                    <option value="CHACARA">Chácara</option>
                                    <option value="OUTRO">Outro</option>
                                </select>
                            </div>
                            <div>
                                <label>Finalidade</label>
                                <select name="finalidade" value={formData.finalidade} onChange={handleChange}>
                                    <option value="VENDA">Venda</option>
                                    <option value="ALUGUEL">Aluguel</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* 2. Endereço */}
                    <div className="cadastro-section">
                        <div className="section-title">
                            <MapPin size={24} color="#f97316" />
                            <h3>2. Localização (Endereço)</h3>
                        </div>
                        <div className="grid-3-cols">
                            <div>
                                <label>Cidade</label>
                                <select name="cidade" value={formData.cidade} onChange={handleChange} required>
                                    <option value="">Selecione a cidade</option>
                                    <option value="Corumbá">Corumbá</option>
                                    <option value="Ladário">Ladário</option>
                                </select>
                            </div>
                            <div>
                                <label>Bairro</label>
                                <select name="bairro" value={formData.bairro} onChange={handleChange} required disabled={!formData.cidade}>
                                    <option value="">Selecione o bairro</option>
                                    {formData.cidade === 'Corumbá' && bairrosCorumba.map(b => (
                                        <option key={b} value={b}>{b}</option>
                                    ))}
                                    {formData.cidade === 'Ladário' && bairrosLadario.map(b => (
                                        <option key={b} value={b}>{b}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label>Número</label>
                                <input type="text" name="numero" value={formData.numero} onChange={handleChange} placeholder="Ex: 1234" />
                            </div>
                            <div className="col-span-2">
                                <label>Rua / Logradouro</label>
                                <input type="text" name="logradouro" value={formData.logradouro} onChange={handleChange} placeholder="Ex: Av. Afonso Pena" />
                            </div>
                            <div>
                                <label>Complemento</label>
                                <input type="text" name="complemento" value={formData.complemento} onChange={handleChange} placeholder="Apto 101" />
                            </div>
                        </div>
                    </div>

                    {/* 3. Preços e Medidas */}
                    <div className="cadastro-section">
                        <div className="section-title">
                            <DollarSign size={24} color="var(--primary-color)" />
                            <h3>3. Valores e Dimensões</h3>
                        </div>
                        <div className="grid-3-cols">
                            <div>
                                <label>Preço (R$)</label>
                                <input type="number" step="0.01" name="preco" required value={formData.preco} onChange={handleChange} placeholder="0.00" />
                            </div>
                            <div>
                                <label>Área Total (m²)</label>
                                <input type="number" step="0.01" name="area_total" value={formData.area_total} onChange={handleChange} placeholder="Ex: 300" />
                            </div>
                            <div>
                                <label>Área Útil (m²)</label>
                                <input type="number" step="0.01" name="area_util" value={formData.area_util} onChange={handleChange} placeholder="Ex: 180" />
                            </div>
                        </div>
                    </div>

                    {/* 4. Cômodos e Garagem */}
                    <div className="cadastro-section">
                        <div className="section-title">
                            <BedDouble size={24} color="#f97316" />
                            <h3>4. Cômodos e Garagem</h3>
                        </div>
                        <div className="grid-5-cols">
                            <div>
                                <label className="lbl-mini">Quartos</label>
                                <input type="number" name="quartos" min="0" value={formData.quartos} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="lbl-mini">Suítes</label>
                                <input type="number" name="suites" min="0" value={formData.suites} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="lbl-mini">Banheiros</label>
                                <input type="number" name="banheiros" min="0" value={formData.banheiros} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="lbl-mini">Vagas (Cob.)</label>
                                <input type="number" name="vagas_garagem_coberta" min="0" value={formData.vagas_garagem_coberta} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="lbl-mini">Vagas (Desc.)</label>
                                <input type="number" name="vagas_garagem_descoberta" min="0" value={formData.vagas_garagem_descoberta} onChange={handleChange} />
                            </div>
                        </div>
                    </div>

                    {/* 5. Comodidades */}
                    <div className="cadastro-section">
                        <div className="section-title">
                            <CheckCircle2 size={24} color="var(--primary-color)" />
                            <h3>5. Comodidades Inclusas</h3>
                        </div>
                        <div className="grid-3-cols mt-3">
                            <label className="checkbox-label">
                                <input type="checkbox" name="aceita_financiamento" checked={formData.aceita_financiamento} onChange={handleChange} />
                                <span>Aceita Financiamento</span>
                            </label>
                            <label className="checkbox-label">
                                <input type="checkbox" name="muro" checked={formData.muro} onChange={handleChange} />
                                <span>Murado</span>
                            </label>
                            <label className="checkbox-label">
                                <input type="checkbox" name="churrasqueira" checked={formData.churrasqueira} onChange={handleChange} />
                                <span>Churrasqueira</span>
                            </label>
                            <label className="checkbox-label">
                                <input type="checkbox" name="piscina" checked={formData.piscina} onChange={handleChange} />
                                <span>Piscina</span>
                            </label>
                            <label className="checkbox-label">
                                <input type="checkbox" name="asfaltado" checked={formData.asfaltado} onChange={handleChange} />
                                <span>Asfaltado</span>
                            </label>
                            <label className="checkbox-label">
                                <input type="checkbox" name="portao_eletronico" checked={formData.portao_eletronico} onChange={handleChange} />
                                <span>Portão Eletrônico</span>
                            </label>
                        </div>

                        <div className="status-selector-wrapper mt-3">
                            <label>Status do Imóvel</label>
                            <div className="status-grid">
                                <label className={`status-card ${formData.status === 'DISPONIVEL' ? 'active-disponivel' : ''}`}>
                                    <input type="radio" name="status" value="DISPONIVEL" checked={formData.status === 'DISPONIVEL'} onChange={handleChange} className="hidden-radio" />
                                    <span>Ativo (Disponível)</span>
                                </label>
                                <label className={`status-card ${formData.status === 'VENDIDO' ? 'active-vendido' : ''}`}>
                                    <input type="radio" name="status" value="VENDIDO" checked={formData.status === 'VENDIDO'} onChange={handleChange} className="hidden-radio" />
                                    <span>Vendido / Alugado</span>
                                </label>
                                <label className={`status-card ${formData.status === 'INATIVO' ? 'active-inativo' : ''}`}>
                                    <input type="radio" name="status" value="INATIVO" checked={formData.status === 'INATIVO'} onChange={handleChange} className="hidden-radio" />
                                    <span>Inativo (Oculto)</span>
                                </label>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Coluna Direita: Galeria de Fotos */}
                <div className="cadastro-form-sidebar">
                    <div className="cadastro-section">
                        <div className="section-title">
                            <ImageIcon size={24} color="var(--primary-color)" />
                            <h3>Galeria de Fotos</h3>
                        </div>

                        <div
                            className="photo-upload-placeholder"
                            style={{ cursor: 'pointer', marginTop: '0' }}
                            onClick={() => document.getElementById('foto-upload').click()}
                        >
                            <Plus size={36} color="#94a3b8" />
                            <p>Selecionar Fotos</p>
                            <span>Clique para buscar imagens</span>
                        </div>
                        <input
                            id="foto-upload"
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleFotoSelect}
                            style={{ display: 'none' }}
                        />

                        {fotosPreviews.length > 0 && (
                            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                                <SortableContext items={fotosPreviews.map(f => f.id)} strategy={rectSortingStrategy}>
                                    <div className="photos-preview-grid">
                                        {fotosPreviews.map((foto) => (
                                            <SortablePhoto
                                                key={foto.id}
                                                foto={foto}
                                                onRemove={handleRemoveFoto}
                                                onSetPrincipal={handleSetPrincipal}
                                            />
                                        ))}
                                    </div>
                                </SortableContext>
                            </DndContext>
                        )}
                    </div>

                    <div className="summary-card">
                        <div className="summary-bg-accent"></div>
                        <h4>Resumo do Cadastro</h4>
                        <ul>
                            <li><strong>Progresso Geral:</strong> 80%</li>
                            <li><strong>Perfil:</strong> Imóvel Padrão</li>
                        </ul>
                        <div className="summary-location-widget">
                            <MapPin size={20} />
                            <div>
                                <p>Local Selecionado</p>
                                <span>{formData.cidade || 'Não informado'}</span>
                            </div>
                        </div>
                    </div>

                </div>
            </form>
        </div>
    );
}
