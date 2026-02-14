"use client";
import ReactTable from '@/components/table/ReactTable';
import useClientes from '../app/clientes/useClientes';
import { columns, Cliente } from '../app/clientes/columns';

const ClientesTable = () => {
  const { clientesList, loading, error } = useClientes();

  if (loading) {
    return <p className="mb-0">Carregando clientes...</p>;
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
