import React from 'react';

export default function Filters({ filters, setFilters, onClear, onApply }) {
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleButtonToggle = (field, value) => {
        setFilters(prev => ({
            ...prev,
            [field]: prev[field] === value ? '' : value
        }));
    };

    // Para o Bairro, uma listagem dummy baseada na cidade
    const bairrosCorumba = ['Centro', 'Aeroporto', 'Maria Leite', 'Popular Velha', 'Cristo Redentor'];
    const bairrosLadario = ['Centro', 'Santo Antonio', 'Boa Esperança'];

    return (
        <div className="filters">
            <h3>Filtrar Por</h3>

            <div className="filter-group">
                <h4>Localização</h4>
                <select name="cidade" value={filters.cidade} onChange={handleChange} style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }}>
                    <option value="">Qualquer Cidade</option>
                    <option value="Corumbá">Corumbá</option>
                    <option value="Ladário">Ladário</option>
                </select>

                <select name="bairro" value={filters.bairro} onChange={handleChange} disabled={!filters.cidade} style={{ width: '100%', padding: '0.5rem' }}>
                    <option value="">Qualquer Bairro</option>
                    {filters.cidade === 'Corumbá' && bairrosCorumba.map(b => (
                        <option key={b} value={b}>{b}</option>
                    ))}
                    {filters.cidade === 'Ladário' && bairrosLadario.map(b => (
                        <option key={b} value={b}>{b}</option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <h4>Tipo de Imóvel</h4>
                <select name="tipo" value={filters.tipo} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }}>
                    <option value="">Todos os Tipos</option>
                    <option value="CASA">Casa</option>
                    <option value="APTO">Apartamento</option>
                    <option value="FAZENDA">Fazenda</option>
                    <option value="TERRENO">Terreno</option>
                    <option value="RANCHO">Rancho</option>
                    <option value="CHACARA">Chácara</option>
                </select>
            </div>

            <div className="filter-group">
                <h4>Preço (R$)</h4>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input type="number" name="preco_min" placeholder="Mínimo" value={filters.preco_min} onChange={handleChange} style={{ width: '50%', padding: '0.5rem' }} />
                    <input type="number" name="preco_max" placeholder="Máximo" value={filters.preco_max} onChange={handleChange} style={{ width: '50%', padding: '0.5rem' }} />
                </div>
            </div>

            <div className="filter-group">
                <h4>Área (m²)</h4>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input type="number" name="area_min" placeholder="Mínimo" value={filters.area_min} onChange={handleChange} style={{ width: '50%', padding: '0.5rem' }} />
                    <input type="number" name="area_max" placeholder="Máximo" value={filters.area_max} onChange={handleChange} style={{ width: '50%', padding: '0.5rem' }} />
                </div>
            </div>

            <div className="filter-group">
                <h4>Quartos</h4>
                <div className="btn-group">
                    {['1', '2', '3', '4'].map(num => (
                        <button
                            key={num}
                            className={filters.quartos === num ? 'active' : ''}
                            onClick={() => handleButtonToggle('quartos', num)}
                        >
                            {num}+
                        </button>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <h4>Suítes</h4>
                <div className="btn-group">
                    {['1', '2', '3', '4'].map(num => (
                        <button
                            key={num}
                            className={filters.suites === num ? 'active' : ''}
                            onClick={() => handleButtonToggle('suites', num)}
                        >
                            {num}+
                        </button>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <h4>Vagas de Garagem</h4>
                <div className="btn-group">
                    {['1', '2', '3', '4'].map(num => (
                        <button
                            key={num}
                            className={filters.vagas === num ? 'active' : ''}
                            onClick={() => handleButtonToggle('vagas', num)}
                        >
                            {num}+
                        </button>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <h4>Comodidades</h4>
                <div className="checkbox-group">
                    <label className="checkbox-label">
                        <input type="checkbox" name="piscina" checked={filters.piscina} onChange={handleChange} /> Piscina
                    </label>
                </div>
            </div>

            <button className="btn-primary" onClick={onApply} style={{ width: '100%', marginBottom: '0.5rem', padding: '0.75rem' }}>
                Buscar Imóveis
            </button>
            <button className="btn-reset" onClick={onClear}>Limpar Filtros</button>
        </div>
    );
}
