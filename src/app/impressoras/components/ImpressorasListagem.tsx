import ImpressorasTable from '@/components/ImpressorasTable';
import FiltrosAtivos from '@/components/FiltrosAtivos';
import styles from '../impressoras.module.css';

interface ImpressorasListagemProps {
  showDrawer: boolean;
  filters: {
    name?: string;
    model?: string;
    manufacturer?: string;
    serial_number?: string;
    technology?: string;
    status?: string;
    location?: string;
  };
  onClearFilters: () => void;
  reloadKey: number;
}

export default function ImpressorasListagem({
  showDrawer,
  filters,
  onClearFilters,
  reloadKey,
}: ImpressorasListagemProps) {
  return (
    <div className={showDrawer ? styles['blurred-content'] : ''}>
      <FiltrosAtivos filtros={filters} onClear={onClearFilters} />
      <section className="card p-3 border-0 shadow-sm d-flex flex-column gap-2">
        <h4>Listagem de Impressoras</h4>
        <ImpressorasTable filters={filters} reloadKey={reloadKey} />
      </section>
    </div>
  );
}
