"use client";
import MainLayout from '@/components/MainLayout';
import styles from './clientes.module.css';
import ClientesTable from '@/components/ClientesTable';
import Header from './components/header';
import FiltrosAtivos from '../../components/FiltrosAtivos';
import Drawer from './components/Drawer';
import { useState } from 'react';

export default function ClientesPage() {
    const [showDrawer, setShowDrawer] = useState(false);
    const [filters, setFilters] = useState<{ nome?: string; cpf_cnpj?: string; tipo_pessoa?: string }>({});
    return (
        <MainLayout>
            <main className='d-flex flex-column gap-2'>
                <Header onOpenFilters={() => setShowDrawer(true)} />
                <Drawer show={showDrawer} onHide={() => setShowDrawer(false)} onFilter={setFilters} />
                <div className={showDrawer ? styles['blurred-content'] : ''}>
                    <FiltrosAtivos filtros={filters} onClear={() => setFilters({})} />
                    <section className="card p-3 border-0 shadow-sm d-flex flex-column gap-2">
                        <h4>Listagem de Clientes</h4>
                        <ClientesTable filters={filters} />
                    </section>
                </div>
            </main> 
        </MainLayout>
    );
}
