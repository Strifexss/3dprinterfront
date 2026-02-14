import { SearchIcon } from 'lucide-react';
import { Offcanvas } from 'react-bootstrap';
import '../drawer-override.css';

interface DrawerProps {
  show: boolean;
  onHide: () => void;
}

export default function Drawer({ show, onHide }: DrawerProps) {
  return (
    <Offcanvas show={show} onHide={onHide} placement="end">
      <Offcanvas.Header closeButton className='border-bottom '> 
        <h3 className='text-primary d-flex align-items-center gap-2'><SearchIcon /> Filtros</h3>
      </Offcanvas.Header>
      <Offcanvas.Body>
        {/* Formulário de filtros será adicionado aqui futuramente */}
      </Offcanvas.Body>
    </Offcanvas>
  );
}
