import { Offcanvas } from 'react-bootstrap';
import FormCreateCliente from './FormCreateCliente';

interface DrawerCreateClienteProps {
  show: boolean;
  onHide: () => void;
  onSuccess?: () => void;
}

export default function DrawerCreateCliente({ show, onHide, onSuccess }: DrawerCreateClienteProps) {
  return (
    <Offcanvas 
      show={show} 
      onHide={onHide} 
      placement="bottom" 
      style={{ height: '100vh' }} 
      backdrop="static" 
      scroll={false} 
      className="drawer-quick drawer-create-cliente"
    >
      <Offcanvas.Header closeButton className="border-bottom">
        <h3 className="text-primary">Novo Cliente</h3>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <FormCreateCliente show={show} onHide={onHide} onSuccess={onSuccess} />
      </Offcanvas.Body>
    </Offcanvas>
  );
}
