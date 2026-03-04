'use client';
import React, { useMemo, useState } from 'react';
import ReactTable from '@/components/table/ReactTable';
import type { Product } from '@/types/product';
import { getColumns } from '@/app/produtos/columns';
import useProdutos from '@/app/produtos/useProdutos';
import DrawerCreateProduto from '@/app/produtos/components/DrawerCreateProduto';
import { useEffect } from 'react';

interface ProdutosTableProps {
  filters?: Partial<Product>;
  reloadKey?: number;
}

const ProdutosTable: React.FC<ProdutosTableProps> = ({ reloadKey }) => {
  const { produtos, loading, error, refetch } = useProdutos(reloadKey);
  const [showEditDrawer, setShowEditDrawer] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState<Product | null>(null);

  const columns = useMemo(
    () =>
      getColumns({
        onEdit: (produto) => {
          setProdutoEditando(produto);
          setShowEditDrawer(true);
        },
      }),
    []
  );

  const handleSuccess = () => {
    setShowEditDrawer(false);
    setProdutoEditando(null);
    void refetch();
  };

  if (loading) return <div>Carregando...</div>;
  if (error) return <div className="text-danger">{error}</div>;
  
  return (
    <>
      <ReactTable<Product>
        columns={columns}
        data={produtos}
        pageSize={10}
        showPagination={false}
        isSearchable={false}
        theadClass="table-light"
        searchBoxClass="mb-2"
      />
      <DrawerCreateProduto
        show={showEditDrawer}
        onHide={() => {
          setShowEditDrawer(false);
          setProdutoEditando(null);
        }}
        onSuccess={handleSuccess}
        produto={produtoEditando}
        modoEdicao={true}
      />
    </>
  );
};

export default ProdutosTable;
