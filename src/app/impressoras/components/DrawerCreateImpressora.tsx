import { Offcanvas } from 'react-bootstrap';
import FormCreateImpressora from './FormCreateImpressora';
import { Impressora } from '../columns';

interface DrawerCreateImpressoraProps {
  show: boolean;
  onHide: () => void;
  onSuccess?: () => void;
  impressora?: Impressora | null;
  modoEdicao?: boolean;
}

export default function DrawerCreateImpressora({
  show,
  onHide,
  onSuccess,
  impressora,
  modoEdicao,
}: DrawerCreateImpressoraProps) {
  return (
    <Offcanvas
      show={show}
      onHide={onHide}
      placement="bottom"
      style={{ height: '100vh', width: "100vw" }}
      backdrop="static"
      scroll={false}
      className="drawer-quick drawer-create-impressora"
    >
      <Offcanvas.Header closeButton className="border-bottom">
        <h3 className="text-primary">{modoEdicao ? 'Editar Impressora' : 'Nova Impressora'}</h3>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <FormCreateImpressora
          show={show}
          onHide={onHide}
          onSuccess={onSuccess}
          impressora={impressora}
          modoEdicao={modoEdicao}
        />
      </Offcanvas.Body>
    </Offcanvas>
  );
}
