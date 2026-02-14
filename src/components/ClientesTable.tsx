"use client";
import ReactTable from '@/components/table/ReactTable';
import useClientes from '../app/clientes/useClientes';
import { columns, Cliente } from '../app/clientes/columns';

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
  const { clientesList, loading, error } = useClientes(filters, reloadKey);

  if (loading) {
    return <SkeletonTable columnsCount={columns.length} rowsCount={8} />;
  }

  if (error) {
    return <p className="mb-0 text-danger">{error}</p>;
  }

  return (
    <ReactTable<Cliente>
      columns={columns}
      data={clientesList}
      pageSize={10}
      showPagination={false}
      theadClass="table-light"
    />
  );
};

export default ClientesTable;
