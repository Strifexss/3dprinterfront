"use client";
import MainLayout from '@/components/MainLayout';
import Header from '@/app/impressoras/components/header';
import Drawer from '@/app/impressoras/components/Drawer';
import DrawerCreateImpressora from '@/app/impressoras/components/DrawerCreateImpressora';
import ImpressorasListagem from '@/app/impressoras/components/ImpressorasListagem';
import { useState } from 'react';

export default function ImpressorasPage() {
  const [showDrawer, setShowDrawer] = useState(false);
  const [showCreateDrawer, setShowCreateDrawer] = useState(false);

  const [filters, setFilters] = useState<{
    name?: string;
    model?: string;
    manufacturer?: string;
    serial_number?: string;
    technology?: string;
    status?: string;
    location?: string;
  }>({});
  
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <MainLayout>
      <main className="d-flex flex-column gap-2">
        <Header
          onOpenFilters={() => setShowDrawer(true)}
          onOpenCreate={() => setShowCreateDrawer(true)}
        />
        <Drawer show={showDrawer} onHide={() => setShowDrawer(false)} onFilter={setFilters} />
        <DrawerCreateImpressora
          show={showCreateDrawer}
          onHide={() => setShowCreateDrawer(false)}
          onSuccess={() => setReloadKey((prev) => prev + 1)}
        />
        <ImpressorasListagem
          showDrawer={showDrawer}
          filters={filters}
          onClearFilters={() => setFilters({})}
          reloadKey={reloadKey}
        />
      </main>
    </MainLayout>
  );
}
