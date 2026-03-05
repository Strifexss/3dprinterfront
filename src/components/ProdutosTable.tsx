'use client';
import React, { useMemo, useState } from 'react';
import ReactTable from '@/components/table/ReactTable';
import type { Product } from '@/types/product';
import { getColumns } from '@/app/produtos/columns';
import useProdutos from '@/app/produtos/useProdutos';
import DrawerCreateProduto from '@/app/produtos/components/DrawerCreateProduto';
import { Button, Modal } from 'react-bootstrap';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';
import { ToastContainer, toast } from 'react-toastify';
import { ThemeSettings, useThemeContext } from '@/common/context/useThemeContext';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';

interface ProdutosTableProps {
  filters?: Partial<Product>;
  reloadKey?: number;
}

const ProdutosTable: React.FC<ProdutosTableProps> = ({ reloadKey, filters }) => {
  const { settings } = useThemeContext();
  const fetchWithAuth = useFetchWithAuth();
  const { produtos, loading, error, refetch } = useProdutos(reloadKey, filters);
  const [showEditDrawer, setShowEditDrawer] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState<Product | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [produtoToDelete, setProdutoToDelete] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const columns = useMemo(
    () =>
      getColumns({
        onEdit: (produto) => {
          setProdutoEditando(produto);
          setShowEditDrawer(true);
        },
        onDelete: (produto) => {
          setProdutoToDelete(produto);
          setDeleteError(null);
          setShowDeleteModal(true);
        },
      }),
    []
  );

  const handleSuccess = () => {
    setShowEditDrawer(false);
    setProdutoEditando(null);
    void refetch();
  };

  const closeDeleteModal = (force = false) => {
    if (isDeleting && !force) {
      return;
    }

    setShowDeleteModal(false);
    setProdutoToDelete(null);
    setDeleteError(null);
  };

  const handleConfirmDelete = async () => {
    if (!produtoToDelete) {
      return;
    }

    setIsDeleting(true);
    setDeleteError(null);
    
    try {
      const response = await fetchWithAuth(`/api/products/${produtoToDelete.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        let errorMessage = 'Erro ao excluir produto.';
        const text = await response.text();

        if (text) {
          try {
            const parsed = JSON.parse(text);
            errorMessage = parsed.error || parsed.message || errorMessage;
          } catch {
            errorMessage = text;
          }
        }

        throw new Error(errorMessage);
      }

      closeDeleteModal(true);
      await refetch();
      toast.success('Produto excluído com sucesso!', {
        theme: settings.theme === ThemeSettings.theme.dark ? 'dark' : 'light',
        position: 'top-center',
        autoClose: 3000,
      });
    } catch (deleteErr) {
      setDeleteError(deleteErr instanceof Error ? deleteErr.message : 'Erro ao excluir produto.');
    } finally {
      setIsDeleting(false);
    }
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

      <Modal show={showDeleteModal} onHide={() => closeDeleteModal()} centered backdrop="static">
        <Modal.Header closeButton={!isDeleting}>
          <Modal.Title>Confirmar exclusão</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-2">
            Deseja realmente excluir o produto <strong>{produtoToDelete?.name ?? '-'}</strong>?
          </p>
          <p className="mb-0 text-muted">Esta ação não pode ser desfeita.</p>
          {deleteError && <div className="alert alert-danger mt-3 mb-0 py-2">{deleteError}</div>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => closeDeleteModal()} disabled={isDeleting}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete} disabled={isDeleting || !produtoToDelete}>
            {isDeleting ? 'Excluindo...' : 'Excluir'}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ProdutosTable;
