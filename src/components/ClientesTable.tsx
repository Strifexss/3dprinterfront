"use client";
import ReactTable from '@/components/table/ReactTable';
import useClientes from '../app/clientes/useClientes';
import { columns, Cliente } from '../app/clientes/columns';

const ClientesTable = () => {
  const { clientesList } = useClientes();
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
