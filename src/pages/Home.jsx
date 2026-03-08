import React, { useState } from 'react';
import Hero from '../components/Hero';
import Filters from '../components/Filters';
import PropertyGrid from '../components/PropertyGrid';

export default function Home({ finalidadeFija, tituloGrid }) {
    const initialState = {
        cidade: '',
        bairro: '',
        tipo: '',
        preco_min: '',
        preco_max: '',
        area_min: '',
        area_max: '',
        quartos: '',
        suites: '',
        vagas: '',
        piscina: false,
        garagem: false,
        jardim: false
    };

    const [filters, setFilters] = useState(initialState);
    const [appliedFilters, setAppliedFilters] = useState(initialState);

    const handleClearFilters = () => {
        setFilters(initialState);
        setAppliedFilters(initialState);
    };

    const handleApplyFilters = () => {
        setAppliedFilters(filters);
    };

    return (
        <>
            <Hero />
            <div className="container">
                <div className="main-content">
                    <Filters
                        filters={filters}
                        setFilters={setFilters}
                        onClear={handleClearFilters}
                        onApply={handleApplyFilters}
                    />
                    <PropertyGrid
                        filters={finalidadeFija ? { ...appliedFilters, finalidade: finalidadeFija } : appliedFilters}
                        titulo={tituloGrid}
                    />
                </div>
            </div>
        </>
    );
}
