import { SearchIcon } from 'lucide-react';
import { Offcanvas } from 'react-bootstrap';
import '../drawer-override.css';
import { useState } from 'react';

interface DrawerProps {
  show: boolean;
  onHide: () => void;
  onFilter?: (filters: {
    name?: string;
    model?: string;
    manufacturer?: string;
    serial_number?: string;
    technology?: string;
    status?: string;
    location?: string;
  }) => void;
}

export default function Drawer({ show, onHide, onFilter }: DrawerProps) {
  const [name, setName] = useState('');
  const [model, setModel] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [technology, setTechnology] = useState('');
  const [status, setStatus] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onFilter) {
      onFilter({
        name: name || undefined,
        model: model || undefined,
        manufacturer: manufacturer || undefined,
        serial_number: serialNumber || undefined,
        technology: technology || undefined,
        status: status || undefined,
        location: location || undefined,
      });
    }
    onHide();
  };

  const handleClear = () => {
    setName('');
    setModel('');
    setManufacturer('');
    setSerialNumber('');
    setTechnology('');
    setStatus('');
    setLocation('');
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
        <form id="impressoras-filtros-form" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nome</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome da impressora"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Modelo</label>
            <input
              type="text"
              className="form-control"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="Modelo"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Fabricante</label>
            <input
              type="text"
              className="form-control"
              value={manufacturer}
              onChange={(e) => setManufacturer(e.target.value)}
              placeholder="Fabricante"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Numero de serie</label>
            <input
              type="text"
              className="form-control"
              value={serialNumber}
              onChange={(e) => setSerialNumber(e.target.value)}
              placeholder="Numero de serie"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Tecnologia</label>
            <select className="form-select" value={technology} onChange={(e) => setTechnology(e.target.value)}>
              <option value="">Todas</option>
              <option value="FDM">FDM</option>
              <option value="SLA">SLA</option>
              <option value="DLP">DLP</option>
              <option value="SLS">SLS</option>
              <option value="MSLA">MSLA</option>
              <option value="FGF">FGF</option>
              <option value="POLYJET">PolyJet</option>
              <option value="DMLS">DMLS</option>
              <option value="BINDERJET">Binder Jet</option>
              <option value="OUTRAS">Outras</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Status</label>
            <input
              type="text"
              className="form-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              placeholder="Status"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Local</label>
            <input
              type="text"
              className="form-control"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Local"
            />
          </div>
        </form>
      </Offcanvas.Body>
      <div
        className="border-top bg-body p-3 d-flex gap-2"
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}
      >
        <button form="impressoras-filtros-form" type="submit" className="btn btn-primary w-50">
          Filtrar
        </button>
        <button type="button" className="btn btn-secondary w-50" onClick={handleClear}>
          Limpar
        </button>
      </div>
    </Offcanvas>
  );
}
