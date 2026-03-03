import { Offcanvas } from 'react-bootstrap';
import FormCreateProduto from './FormCreateProduto';
import { Product } from '@/types/product';
import '../drawer-override.css';

interface DrawerCreateProdutoProps {
  show: boolean;
  onHide: () => void;
  onSuccess?: () => void;
  produto?: Product | null;
  modoEdicao?: boolean;
}

export default function DrawerCreateProduto({
  show,
  onHide,
  onSuccess,
  produto,
  modoEdicao,
}: DrawerCreateProdutoProps) {
  return (
    <Offcanvas
      show={show}
      onHide={onHide}
      placement="bottom"
      backdrop="static"
      scroll={false}
      className="drawer-quick drawer-create-produto"
      style={{
        height: '100vh',
        maxHeight: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1050,
      }}
    >
      <Offcanvas.Header closeButton className="border-bottom">
        <h3 className="text-primary">{modoEdicao ? 'Editar Produto' : 'Novo Produto'}</h3>
      </Offcanvas.Header>
        <Offcanvas.Body className="bg-[#f4f6fa]">
        <FormCreateProduto
          show={show}
          onHide={onHide}
          onSuccess={onSuccess}
          produto={produto}
          modoEdicao={modoEdicao}
        />
      </Offcanvas.Body>
    </Offcanvas>
  );
}
