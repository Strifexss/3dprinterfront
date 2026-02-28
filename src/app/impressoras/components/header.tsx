import { Filter, Plus } from 'lucide-react';
import { Button } from 'react-bootstrap';

interface HeaderProps {
  onOpenFilters: () => void;
  onOpenCreate: () => void;
}

export default function Header({ onOpenFilters, onOpenCreate }: HeaderProps) {
  return (
    <header className="d-flex align-items-center justify-content-between" style={{ paddingTop: '2rem' }}>
      <section>
        <h1 className="m-0 fs-2 fw-semibold">Impressoras</h1>
        <p>Centralize, organize e gerencie suas impressoras</p>
      </section>
      <section className="d-flex gap-2">
        <Button variant="primary" onClick={onOpenCreate}>
          <Plus size={18} /> Nova Impressora
        </Button>
        <Button variant="outline-primary" onClick={onOpenFilters}>
          <Filter size={18} /> Filtros
        </Button>
      </section>
    </header>
  );
}
