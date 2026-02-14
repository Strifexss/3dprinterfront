import { SearchIcon } from 'lucide-react';
import { Offcanvas } from 'react-bootstrap';
import '../drawer-override.css';


interface DrawerProps {
  show: boolean;
  onHide: () => void;
  onFilter?: (filters: { nome?: string; cpf_cnpj?: string; tipo_pessoa?: string }) => void;
}

import { useState } from 'react';

export default function Drawer({ show, onHide, onFilter }: DrawerProps) {
  const [nome, setNome] = useState('');
  const [cpfCnpj, setCpfCnpj] = useState('');
  const [tipoPessoa, setTipoPessoa] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onFilter) {
      onFilter({
        nome: nome || undefined,
        cpf_cnpj: cpfCnpj || undefined,
        tipo_pessoa: tipoPessoa || undefined,
      });
    }
    onHide();
  };

  const handleClear = () => {
    setNome('');
    setCpfCnpj('');
    setTipoPessoa('');
    if (onFilter) onFilter({});
    onHide();
  };

  return (
    <Offcanvas show={show} onHide={onHide} placement="end">
      <Offcanvas.Header closeButton className='border-bottom '> 
        <h3 className='text-primary d-flex align-items-center gap-2'><SearchIcon /> Filtros</h3>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <form id="clientes-filtros-form" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nome</label>
            <input type="text" className="form-control" value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome do cliente" />
          </div>
          <div className="mb-3">
            <label className="form-label">CPF/CNPJ</label>
            <input type="text" className="form-control" value={cpfCnpj} onChange={e => setCpfCnpj(e.target.value)} placeholder="CPF ou CNPJ" />
          </div>
          <div className="mb-3">
            <label className="form-label">Tipo de Pessoa</label>
            <select className="form-select" value={tipoPessoa} onChange={e => setTipoPessoa(e.target.value)}>
              <option value="">Todos</option>
              <option value="F">Física</option>
              <option value="J">Jurídica</option>
            </select>
          </div>
        </form>
      </Offcanvas.Body>
      <div className="border-top bg-body p-3 d-flex gap-2" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <button form="clientes-filtros-form" type="submit" className="btn btn-primary w-50">Filtrar</button>
        <button type="button" className="btn btn-secondary w-50" onClick={handleClear}>Limpar</button>
      </div>
    </Offcanvas>
  );
}
