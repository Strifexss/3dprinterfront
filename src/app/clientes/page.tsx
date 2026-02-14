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
    return (
        <MainLayout>
            <main className='d-flex flex-column gap-2'>
                <Header onOpenFilters={() => setShowDrawer(true)} />
                <Drawer show={showDrawer} onHide={() => setShowDrawer(false)} />
                <div className={showDrawer ? styles['blurred-content'] : ''}>
                    <FiltrosAtivos />
                    <section className="card p-3 border-0 shadow-sm d-flex flex-column gap-2">
                        <h4>Listagem de Clientes</h4>
                        <ClientesTable />
                    </section>
                </div>
            </main>
        </MainLayout>
    );
}
