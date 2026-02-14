"use client";
import MainLayout from '@/components/MainLayout';
import styles from './clientes.module.css';
import ClientesTable from '@/components/ClientesTable';
import Header from './components/header';
import { Offcanvas } from 'react-bootstrap';
import FiltrosAtivos from '../../components/FiltrosAtivos';
import Drawer from './components/Drawer';
import DrawerCreateCliente from './components/DrawerCreateCliente';
import { useState } from 'react';

export default function ClientesPage() {
    const [showDrawer, setShowDrawer] = useState(false);
    const [showCreateDrawer, setShowCreateDrawer] = useState(false);
    const [filters, setFilters] = useState<{ nome?: string; cpf_cnpj?: string; tipo_pessoa?: string }>({});
    const [reloadKey, setReloadKey] = useState(0);

    return (
        <MainLayout>
            <main className='d-flex flex-column gap-2'>
                <Header 
                    onOpenFilters={() => setShowDrawer(true)}
                    onOpenCreate={() => setShowCreateDrawer(true)}
                />
                <Drawer show={showDrawer} onHide={() => setShowDrawer(false)} onFilter={setFilters} />
                <DrawerCreateCliente
                    show={showCreateDrawer}
                    onHide={() => setShowCreateDrawer(false)}
                    onSuccess={() => setReloadKey((prev) => prev + 1)}
                />
                <div className={showDrawer ? styles['blurred-content'] : ''}>
                    <FiltrosAtivos filtros={filters} onClear={() => setFilters({})} />
                    <section className="card p-3 border-0 shadow-sm d-flex flex-column gap-2">
                        <h4>Listagem de Clientes</h4>
                        <ClientesTable filters={filters} reloadKey={reloadKey} />
                    </section>
                </div>
            </main>
        </MainLayout>
    );
}
