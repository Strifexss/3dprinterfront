import ClientesTable from '@/components/ClientesTable';
import FiltrosAtivos from '@/components/FiltrosAtivos';
import styles from '../clientes.module.css';

interface ClientesListagemProps {
  showDrawer: boolean;
  filters: { nome?: string; cpf_cnpj?: string; tipo_pessoa?: string };
  onClearFilters: () => void;
  reloadKey: number;
}

export default function ClientesListagem({
  showDrawer,
  filters,
  onClearFilters,
  reloadKey,
}: ClientesListagemProps) {
  return (
    <div className={showDrawer ? styles['blurred-content'] : ''}>
      <FiltrosAtivos filtros={filters} onClear={onClearFilters} />
      <section className="card p-3 border-0 shadow-sm d-flex flex-column gap-2">
        <h4>Listagem de Clientes</h4>
        <ClientesTable filters={filters} reloadKey={reloadKey} />
      </section>
    </div>
  );
}
