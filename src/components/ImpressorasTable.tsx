"use client";
import { useMemo, useState } from 'react';
import ReactTable from '@/components/table/ReactTable';
import useImpressoras from '@/app/impressoras/useImpressoras';
import { Impressora, getColumns } from '@/app/impressoras/columns';
import DrawerCreateImpressora from '@/app/impressoras/components/DrawerCreateImpressora';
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

interface ImpressorasTableProps {
  filters?: {
    name?: string;
    model?: string;
    manufacturer?: string;
    serial_number?: string;
    technology?: string;
    status?: string;
    location?: string;
  };
  reloadKey?: number;
}

const ImpressorasTable = ({ filters, reloadKey }: ImpressorasTableProps) => {
  const { settings } = useThemeContext();
  const fetchWithAuth = useFetchWithAuth();
  const { impressorasList, loading, error, refetchImpressoras } = useImpressoras(filters, reloadKey);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [impressoraToDelete, setImpressoraToDelete] = useState<Impressora | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [showEditDrawer, setShowEditDrawer] = useState(false);
  const [impressoraEditando, setImpressoraEditando] = useState<Impressora | null>(null);

  const columns = useMemo(
    () =>
      getColumns({
        onDelete: (impressora: Impressora) => {
          setImpressoraToDelete(impressora);
          setDeleteError(null);
          setShowDeleteModal(true);
        },
        onEdit: (impressora: Impressora) => {
          setImpressoraEditando(impressora);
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
    setImpressoraToDelete(null);
    setDeleteError(null);
  };

  const handleConfirmDelete = async () => {
    if (!impressoraToDelete) {
      return;
    }

    setIsDeleting(true);
    setDeleteError(null);

    try {
      const response = await fetchWithAuth(`/api/printers/${impressoraToDelete.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        let errorMessage = 'Erro ao excluir impressora.';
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
      await refetchImpressoras();
      toast.success('Impressora excluida com sucesso!');
    } catch (deleteErr) {
      setDeleteError(deleteErr instanceof Error ? deleteErr.message : 'Erro ao excluir impressora.');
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
          <ReactTable<Impressora>
            columns={columns}
            data={impressorasList}
            pageSize={10}
            showPagination={false}
            theadClass="table-light"
          />
          <DrawerCreateImpressora
            show={showEditDrawer}
            onHide={() => {
              setShowEditDrawer(false);
              setImpressoraEditando(null);
            }}
            onSuccess={refetchImpressoras}
            impressora={impressoraEditando}
            modoEdicao={true}
          />
        </>
      )}

      <Modal show={showDeleteModal} onHide={() => closeDeleteModal()} centered backdrop="static">
        <Modal.Header closeButton={!isDeleting}>
          <Modal.Title>Confirmar exclusao</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-2">
            Deseja realmente excluir a impressora <strong>{impressoraToDelete?.name ?? '-'}</strong>?
          </p>
          <p className="mb-0 text-muted">Esta acao nao pode ser desfeita.</p>
          {deleteError && <div className="alert alert-danger mt-3 mb-0 py-2">{deleteError}</div>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => closeDeleteModal()} disabled={isDeleting}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete} disabled={isDeleting || !impressoraToDelete}>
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

export default ImpressorasTable;
