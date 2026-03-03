import { Filter, Pencil, Plus } from 'lucide-react';
import { Button } from 'react-bootstrap';

interface HeaderProps {
  onOpenFilters: () => void;
  onOpenCreate: () => void;
  onOpenManageGroups: () => void;
}

export default function Header({ onOpenFilters, onOpenCreate, onOpenManageGroups }: HeaderProps) {
  return (
    <header className="d-flex align-items-center justify-content-between" style={{ paddingTop: '2rem' }}>
      <section>
        <h1 className="m-0 fs-2 fw-semibold">Produtos</h1>
        <p>Centralize, organize e gerencie seus produtos</p>
      </section>
      <section className="d-flex gap-2">
        <Button variant="primary" onClick={onOpenCreate}>
          <Plus size={18} /> Novo Produto
        </Button>
        <Button variant="primary" onClick={onOpenManageGroups}>
          <Pencil size={18} /> Gerenciar Grupos
        </Button>
        <Button variant="outline-primary" onClick={onOpenFilters}>
          <Filter size={18} /> Filtros
        </Button>
      </section>
    </header>
  );
}
