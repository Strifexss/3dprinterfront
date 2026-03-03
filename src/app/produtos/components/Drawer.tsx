import { SearchIcon } from 'lucide-react';
import { Offcanvas } from 'react-bootstrap';
import '../drawer-override.css';
import { useState } from 'react';

interface DrawerProps {
  show: boolean;
  onHide: () => void;
  onFilter?: (filters: {
    sku?: string;
    name?: string;
    material?: string;
    color?: string;
    unit?: string;
    status?: string;
  }) => void;
}

export default function Drawer({ show, onHide, onFilter }: DrawerProps) {
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [material, setMaterial] = useState('');
  const [color, setColor] = useState('');
  const [unit, setUnit] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onFilter) {
      onFilter({
        sku: sku || undefined,
        name: name || undefined,
        material: material || undefined,
        color: color || undefined,
        unit: unit || undefined,
        status: status || undefined,
      });
    }
    onHide();
  };

  const handleClear = () => {
    setSku('');
    setName('');
    setMaterial('');
    setColor('');
    setUnit('');
    setStatus('');
    if (onFilter) onFilter({});
    onHide();
  };

  return (
    <Offcanvas show={show} onHide={onHide} placement="end">
      <Offcanvas.Header closeButton className="border-bottom">
        <h3 className="text-primary d-flex align-items-center gap-2">
          <SearchIcon /> Filtros
        </h3>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <form id="produtos-filtros-form" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">SKU</label>
            <input
              type="text"
              className="form-control"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="Ex: FIL-001"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Nome</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome do produto"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Material</label>
            <input
              type="text"
              className="form-control"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              placeholder="Ex: PLA, ABS, Resina"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Cor</label>
            <input
              type="text"
              className="form-control"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="Ex: Preto, Branco"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Unidade</label>
            <input
              type="text"
              className="form-control"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder="Ex: kg, l, un"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Status</label>
            <select
              className="form-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Todos</option>
              <option value="true">Ativo</option>
              <option value="false">Inativo</option>
            </select>
          </div>
        </form>
      </Offcanvas.Body>
      <Offcanvas.Header className="border-top d-flex gap-2">
        <button
          type="submit"
          form="produtos-filtros-form"
          className="btn btn-primary flex-grow-1"
        >
          Filtrar
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="btn btn-outline-secondary flex-grow-1"
        >
          Limpar
        </button>
      </Offcanvas.Header>
    </Offcanvas>
  );
}
