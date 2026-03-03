import FiltrosAtivos from '@/components/FiltrosAtivos';
import styles from '../produtos.module.css';
import ProdutosTable from '@/components/ProdutosTable';

interface ProdutosListagemProps {
  showDrawer: boolean;
  filters: {
    sku?: string;
    name?: string;
    material?: string;
    color?: string;
    unit?: string;
    status?: string;
  };
  onClearFilters: () => void;
  reloadKey: number;
}

export default function ProdutosListagem({
  showDrawer,
  filters,
  onClearFilters,
  reloadKey,
}: ProdutosListagemProps) {
  return (
    <div className={showDrawer ? styles['blurred-content'] : ''}>
      <FiltrosAtivos filtros={filters} onClear={onClearFilters} />
      <section className="card p-3 border-0 shadow-sm d-flex flex-column gap-2">
        <h4>Listagem de Produtos</h4>
        <ProdutosTable filters={filters} reloadKey={reloadKey} />
      </section>
    </div>
  );
}
