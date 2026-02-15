"use client";
import { useMemo, useState } from 'react';
import ReactTable from '@/components/table/ReactTable';
import useClientes from '../app/clientes/useClientes';
import { Cliente, getColumns } from '../app/clientes/columns';
import DrawerCreateCliente from '../app/clientes/components/DrawerCreateCliente';
import { Button, Modal } from 'react-bootstrap';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';
import { ToastContainer, toast } from 'react-toastify';
import { ThemeSettings, useThemeContext } from '@/common/context/useThemeContext';
import 'react-toastify/dist/ReactToastify.css';

function SkeletonTable({ columnsCount = 7, rowsCount = 8 }) {
  return (
    <table className="table">
      <thead className="table-light">
        <tr>
          {Array.from({ length: columnsCount }).map((_, idx) => (
            <th key={idx}>
              <div style={{ background: '#e0e0e0', height: 16, borderRadius: 4, width: '80%' }} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rowsCount }).map((_, rowIdx) => (
          <tr key={rowIdx}>
            {Array.from({ length: columnsCount }).map((_, colIdx) => (
              <td key={colIdx}>
                <div style={{ background: '#e0e0e0', height: 14, borderRadius: 4, width: '80%', margin: '4px 0' }} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface ClientesTableProps {
  filters?: { nome?: string; cpf_cnpj?: string; tipo_pessoa?: string };
  reloadKey?: number;
}

const ClientesTable = ({ filters, reloadKey }: ClientesTableProps) => {
  const { settings } = useThemeContext();
  const fetchWithAuth = useFetchWithAuth();
  const { clientesList, loading, error, refetchClientes } = useClientes(filters, reloadKey);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [clienteToDelete, setClienteToDelete] = useState<Cliente | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [showEditDrawer, setShowEditDrawer] = useState(false);
  const [clienteEditando, setClienteEditando] = useState<Cliente | null>(null);

  const columns = useMemo(
    () =>
      getColumns({
        onDelete: (cliente) => {
          setClienteToDelete(cliente);
          setDeleteError(null);
          setShowDeleteModal(true);
        },
        onEdit: (cliente) => {
          setClienteEditando(cliente);
          setShowEditDrawer(true);
        },
      }),
    []
  );

  const closeDeleteModal = (force = false) => {
    if (isDeleting && !force) {
      return;
    }

    setShowDeleteModal(false);
    setClienteToDelete(null);
    setDeleteError(null);
  };

  const handleConfirmDelete = async () => {
    if (!clienteToDelete) {
      return;
    }

    setIsDeleting(true);
    setDeleteError(null);

    try {
      const response = await fetchWithAuth(`/api/clients/${clienteToDelete.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        let errorMessage = 'Erro ao excluir cliente.';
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
      await refetchClientes();
      toast.success('Cliente excluído com sucesso!');
    } catch (deleteErr) {
      setDeleteError(deleteErr instanceof Error ? deleteErr.message : 'Erro ao excluir cliente.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      {loading ? (
        <SkeletonTable columnsCount={columns.length} rowsCount={8} />
      ) : error ? (
        <p className="mb-0 text-danger">{error}</p>
      ) : (
        <>
          <ReactTable<Cliente>
            columns={columns}
            data={clientesList}
            pageSize={10}
            showPagination={false}
            theadClass="table-light"
          />
          <DrawerCreateCliente
            show={showEditDrawer}
            onHide={() => {
              setShowEditDrawer(false);
              setClienteEditando(null);
            }}
            onSuccess={refetchClientes}
            cliente={clienteEditando}
            modoEdicao={true}
          />
        </>
      )}

      <Modal show={showDeleteModal} onHide={() => closeDeleteModal()} centered backdrop="static">
        <Modal.Header closeButton={!isDeleting}>
          <Modal.Title>Confirmar exclusão</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-2">
            Deseja realmente excluir o cliente <strong>{clienteToDelete?.nome ?? '-'}</strong>?
          </p>
          <p className="mb-0 text-muted">Esta ação não pode ser desfeita.</p>
          {deleteError && <div className="alert alert-danger mt-3 mb-0 py-2">{deleteError}</div>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => closeDeleteModal()} disabled={isDeleting}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete} disabled={isDeleting || !clienteToDelete}>
            {isDeleting ? 'Excluindo...' : 'Excluir'}
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme={settings.theme === ThemeSettings.theme.dark ? 'dark' : 'light'}
        style={{ zIndex: 2000 }}
      />
    </>
  );
};

export default ClientesTable;
