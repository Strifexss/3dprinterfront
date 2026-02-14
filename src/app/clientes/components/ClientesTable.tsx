import ReactTable from '@/components/table/ReactTable';
import useClientes from '../useClientes';
import { columns, Cliente } from '../columns';

const ClientesTable = () => {
  const { clientesList } = useClientes();
  return (
    <ReactTable<Cliente>
      columns={columns}
      data={clientesList}
      pageSize={10}
      showPagination={false}
      isSearchable={true}
      theadClass="table-light"
      searchBoxClass="mb-2"
    />
  );
};

export default ClientesTable;
