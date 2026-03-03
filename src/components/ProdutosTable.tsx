import React from 'react';
import ReactTable from '@/components/table/ReactTable';
import type { Product } from '@/types/product';
import { columns } from '@/app/produtos/columns';
import useProdutos from '@/app/produtos/useProdutos';

interface ProdutosTableProps {
  filters?: Partial<Product>;
  reloadKey?: number;
}

import { useEffect } from 'react';

const ProdutosTable: React.FC<ProdutosTableProps> = ({ reloadKey }) => {
  const { produtos, loading, error, refetch } = useProdutos();

  useEffect(() => {
    if (reloadKey !== undefined) {
      refetch();
    }
  }, [reloadKey, refetch]);

  if (loading) return <div>Carregando...</div>;
  if (error) return <div className="text-danger">{error}</div>;
  return (
    <ReactTable<Product>
      columns={columns}
      data={produtos}
      pageSize={10}
      showPagination={false}
      isSearchable={false}
      theadClass="table-light"
      searchBoxClass="mb-2"
    />
  );
};

export default ProdutosTable;
