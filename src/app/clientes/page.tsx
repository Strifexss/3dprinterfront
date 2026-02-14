"use client";
import MainLayout from '@/components/MainLayout';
import Header from './components/header';
import Drawer from './components/Drawer';
import DrawerCreateCliente from './components/DrawerCreateCliente';
import ClientesListagem from './components/ClientesListagem';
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
                <ClientesListagem
                    showDrawer={showDrawer}
                    filters={filters}
                    onClearFilters={() => setFilters({})}
                    reloadKey={reloadKey}
                />
            </main>
        </MainLayout>
    );
}
