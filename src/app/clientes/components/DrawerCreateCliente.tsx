import { Offcanvas } from 'react-bootstrap';
import FormCreateCliente from './FormCreateCliente';

import { Cliente } from '../columns';


interface DrawerCreateClienteProps {
  show: boolean;
  onHide: () => void;
  onSuccess?: () => void;
  cliente?: Cliente | null;
  modoEdicao?: boolean;
}

function DrawerCreateCliente({ show, onHide, onSuccess, cliente, modoEdicao }: DrawerCreateClienteProps) {

  return (
    <Offcanvas
      show={show}
      onHide={onHide}
      placement="end"
      style={{ height: '100vh', width: '50vw' }}
      backdrop="static"
      scroll={false}
      className="drawer-quick drawer-create-cliente"
    >
      <Offcanvas.Header closeButton className="border-bottom">
        <h3 className="text-primary">
          {modoEdicao ? 'Editar Cliente' : 'Novo Cliente'}
        </h3>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <FormCreateCliente
          show={show}
          onHide={onHide}
          onSuccess={onSuccess}
          cliente={cliente}
          modoEdicao={modoEdicao}
        />
      </Offcanvas.Body>
    </Offcanvas>
  );
}

export default DrawerCreateCliente;
