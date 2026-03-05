"use client";
import MainLayout from '@/components/MainLayout';
import Header from '@/app/produtos/components/header';
import Drawer from '@/app/produtos/components/Drawer';
import DrawerCreateProduto from '@/app/produtos/components/DrawerCreateProduto';
import ProdutosListagem from '@/app/produtos/components/ProdutosListagem';
import ManageGroupsModal from '@/app/produtos/components/ManageGroupsModal';
import useProductGroups from '@/app/produtos/useProductGroups';
import { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';

export default function ProdutosPage() {
  const [showDrawer, setShowDrawer] = useState(false);
  const [showCreateDrawer, setShowCreateDrawer] = useState(false);
  const [showManageGroupsModal, setShowManageGroupsModal] = useState(false);

  const [filters, setFilters] = useState<{
    sku?: string;
    name?: string;
    material?: string;
    color?: string;
    unit?: string;
    status?: string;
  }>({});
  
  const [reloadKey, setReloadKey] = useState(0);
  const { data: groups, loading: groupsLoading, refetch: refetchGroups } = useProductGroups(showManageGroupsModal);

  return (
    <MainLayout>
      <main className="d-flex flex-column gap-2">
        <Header
          onOpenFilters={() => setShowDrawer(true)}
          onOpenCreate={() => setShowCreateDrawer(true)}
          onOpenManageGroups={() => setShowManageGroupsModal(true)}
        />
        <Drawer show={showDrawer} onHide={() => setShowDrawer(false)} onFilter={setFilters} />
        <DrawerCreateProduto
          show={showCreateDrawer}
          onHide={() => setShowCreateDrawer(false)}
          onSuccess={() => setReloadKey((prev) => prev + 1)}
        />
        <ManageGroupsModal 
          show={showManageGroupsModal}
          onHide={() => setShowManageGroupsModal(false)} 
          groups={groups}
          loading={groupsLoading}
          onRefresh={refetchGroups}
        />
        <ProdutosListagem
          showDrawer={showDrawer}
          filters={filters}
          onClearFilters={() => setFilters({})}
          reloadKey={reloadKey}
        />
        <ToastContainer position='top-center'/>
      </main>
    </MainLayout>
  );
}
