import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Shield, AlertTriangle, Phone } from 'lucide-react';

export default function Perfil() {
    const { user, token, login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [uploadingImage, setUploadingImage] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Estados para controle de upload de foto localmente
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    // Imagem base (Profile Genérico)
    const baseAvatarUrl = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80";

    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        whatsapp: '',
        papel: ''
    });

    // Estado local para a nova senha (apenas visual por enquanto, precisaria de endpoint de senha no back)
    const [passwordData, setPasswordData] = useState({
        novaSenha: '',
        confirmarSenha: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                nome: user.nome || '',
                email: user.email || '',
                whatsapp: user.whatsapp || '',
                papel: user.papel || ''
            });
            // Clear any local preview when user data changes (e.g., on initial load or re-login)
            setSelectedFile(null);
            setPreviewUrl(null);
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    }

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Define o arquivo para ser enviado depois e gera preview local
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setMessage({ type: '', text: '' }); // Limpa eventuais mensagens de erro
    };

    const handlePhotoSubmit = async () => {
        if (!selectedFile) return;

        setUploadingImage(true);
        setMessage({ type: '', text: '' });

        try {
            const formDataUpload = new FormData();
            formDataUpload.append('foto', selectedFile);

            const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';
            const response = await fetch(`${apiBaseUrl}/usuarios/${user.id}/foto`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`
                    // FormData define o multipart boundary automaticamente
                },
                body: formDataUpload,
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("Erro no upload:", errorData);
                throw new Error(`${errorData.error || 'Erro ao salvar a foto'} ${errorData.details ? '- ' + errorData.details : ''}`);
            }

            const fotoAtualizada = await response.json();

            // Sucesso: atualiza context, limpa file local e mostra mensagem
            login({ ...user, foto: fotoAtualizada }, token);
            setSelectedFile(null);
            setPreviewUrl(null); // Clear preview after successful upload
            setMessage({ type: 'success', text: 'Foto salva com sucesso!' });
        } catch (error) {
            setMessage({ type: 'error', text: error.message });
        } finally {
            setUploadingImage(false);
        }
    };

    const handlePhotoDelete = async () => {
        if (!user.foto && !selectedFile) return; // Only proceed if there's a photo to delete or a file selected

        setUploadingImage(true);
        setMessage({ type: '', text: '' });

        try {
            // If there's a selected file locally, just clear it without API call
            if (selectedFile) {
                setSelectedFile(null);
                setPreviewUrl(null);
                setMessage({ type: 'success', text: 'Seleção de foto removida.' });
            } else {
                const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';
                const response = await fetch(`${apiBaseUrl}/usuarios/${user.id}/foto`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error('Erro ao deletar imagem');
                }

                // Atualiza o contexto (removendo a foto)
                const newUser = { ...user };
                delete newUser.foto;
                login(newUser, token);

                setMessage({ type: 'success', text: 'Foto removida com sucesso!' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: error.message });
        } finally {
            setUploadingImage(false);
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        if (passwordData.novaSenha && passwordData.novaSenha !== passwordData.confirmarSenha) {
            setMessage({ type: 'error', text: 'As senhas não coincidem.' });
            setLoading(false);
            return;
        }

        try {
            const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';
            const response = await fetch(`${apiBaseUrl}/usuarios/${user.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    nome: formData.nome,
                    email: formData.email,
                    whatsapp: formData.whatsapp,
                    papel: formData.papel
                    // Senha não tratada aqui ainda para não quebrar a API atual
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Erro ao atualizar perfil');
            }

            const updatedUser = await response.json();

            // A API retorna o objeto de usuário atualizado. Atualizamos nosso contexto:
            login(updatedUser, token);
            setMessage({ type: 'success', text: 'Perfil atualizado com sucesso!' });

            // Clean up password fields
            setPasswordData({ novaSenha: '', confirmarSenha: '' });
        } catch (error) {
            setMessage({ type: 'error', text: error.message });
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="perfil-page-container">
            <div className="perfil-content-wrapper">

                {/* Header */}
                <div className="perfil-header">
                    <h2>Editar Perfil</h2>
                    <p>Atualize suas informações pessoais e gerencie sua segurança.</p>
                </div>

                {message.text && (
                    <div style={{ padding: '1rem', marginBottom: '1.5rem', borderRadius: '0.5rem', backgroundColor: message.type === 'success' ? '#d1e7dd' : '#f8d7da', color: message.type === 'success' ? '#0f5132' : '#842029', border: `1px solid ${message.type === 'success' ? '#badbcc' : '#f5c2c7'}` }}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Profile Header Card */}
                    <div className="perfil-main-card">
                        <div className="perfil-card-flex">
                            <div className="perfil-avatar-wrapper">
                                <img
                                    className="perfil-avatar-img"
                                    src={previewUrl || user.foto?.url || baseAvatarUrl}
                                    alt="Profile"
                                    style={{ opacity: uploadingImage ? 0.5 : 1 }}
                                />
                                <label className="btn-upload-photo" title="Selecionar Foto">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg>
                                    <input type="file" accept="image/*" onChange={handleFileSelect} disabled={uploadingImage} style={{ display: 'none' }} />
                                </label>
                            </div>
                            <div className="perfil-info-text">
                                <div className="perfil-name-row">
                                    <h3>{user.nome}</h3>
                                    <span className="badge-role-primary">{user.papel || 'CORRETOR'}</span>
                                </div>
                                <p className="perfil-member-since">Membro desde {new Date(user.created_at || Date.now()).toLocaleDateString('pt-BR')}</p>
                                <div className="perfil-card-actions">
                                    {(user.foto || selectedFile) && ( // Show remove button if there's an existing photo or a selected file
                                        <button type="button" className="btn-remove-photo" onClick={handlePhotoDelete} disabled={uploadingImage}>
                                            Remover Foto
                                        </button>
                                    )}

                                    {selectedFile ? (
                                        <button type="button" className="btn-change-photo" onClick={handlePhotoSubmit} disabled={uploadingImage} style={{ backgroundColor: '#22c55e' }}>
                                            {uploadingImage ? 'Enviando...' : 'Salvar Foto'}
                                        </button>
                                    ) : (
                                        <label className="btn-change-photo" style={{ cursor: 'pointer', margin: 0 }}>
                                            Alterar Foto
                                            <input type="file" accept="image/*" onChange={handleFileSelect} style={{ display: 'none' }} disabled={uploadingImage} />
                                        </label>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="perfil-sections-grid">
                        {/* Dados Pessoais */}
                        <div className="perfil-section">
                            <div className="perfil-section-header personal">
                                <User size={24} className="icon-color" />
                                <h4>Dados Pessoais</h4>
                            </div>

                            <div>
                                <div className="perfil-form-group">
                                    <label className="perfil-label">Nome Completo</label>
                                    <input
                                        type="text"
                                        name="nome"
                                        className="perfil-input"
                                        value={formData.nome}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="perfil-form-group">
                                    <label className="perfil-label">E-mail</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="perfil-input"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="perfil-form-group">
                                    <label className="perfil-label">WhatsApp</label>
                                    <div className="perfil-input-icon-wrapper">
                                        <Phone size={18} className="input-icon" />
                                        <input
                                            type="text"
                                            name="whatsapp"
                                            className="perfil-input perfil-input-with-icon"
                                            value={formData.whatsapp}
                                            onChange={handleChange}
                                            placeholder="(11) 98765-4321"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Segurança & Sistema */}
                        <div className="perfil-section">
                            <div className="perfil-section-header security">
                                <Shield size={24} className="icon-color" />
                                <h4>Segurança & Sistema</h4>
                            </div>

                            <div>
                                <div className="perfil-info-box-grid">
                                    <div className="perfil-info-box">
                                        <label className="perfil-label">Papel</label>
                                        <p className="primary-text uppercase">{user.papel || 'CORRETOR'}</p>
                                    </div>
                                    <div className="perfil-info-box">
                                        <label className="perfil-label">Data de Criação</label>
                                        <p>{new Date(user.created_at || Date.now()).toLocaleDateString('pt-BR')}</p>
                                    </div>
                                </div>

                                <div style={{ paddingTop: '1rem' }}>
                                    <h5 className="password-section-title">Alterar Senha</h5>
                                    <div className="perfil-form-group">
                                        <label className="perfil-label">Nova Senha</label>
                                        <input
                                            type="password"
                                            name="novaSenha"
                                            value={passwordData.novaSenha}
                                            onChange={handlePasswordChange}
                                            className="perfil-input"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <div className="perfil-form-group">
                                        <label className="perfil-label">Confirmar Nova Senha</label>
                                        <input
                                            type="password"
                                            name="confirmarSenha"
                                            value={passwordData.confirmarSenha}
                                            onChange={handlePasswordChange}
                                            className="perfil-input"
                                            placeholder="••••••••"
                                        />
                                    </div>

                                    <div className="perfil-alert-info">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="CurrentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px', color: '#c2410c' }}><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                                        <p>A senha deve conter pelo menos 8 caracteres, uma letra maiúscula e um número.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="perfil-action-bar">
                        <button type="button" className="btn-cancel-profile">
                            Cancelar Alterações
                        </button>
                        <button type="submit" className="btn-save-profile" disabled={loading}>
                            {loading ? 'Salvando...' : 'Salvar Perfil'}
                        </button>
                    </div>
                </form>

                {/* Danger Zone */}
                <div className="danger-zone">
                    <div className="danger-zone-content">
                        <div>
                            <h4>
                                <AlertTriangle size={20} />
                                Zona de Perigo
                            </h4>
                            <p>Excluir sua conta é uma ação permanente e não pode ser desfeita.</p>
                        </div>
                        <button type="button" className="btn-danger-outline">
                            Desativar Conta
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
