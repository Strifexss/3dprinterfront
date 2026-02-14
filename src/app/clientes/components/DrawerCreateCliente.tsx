import { Offcanvas } from 'react-bootstrap';
import { useState, useRef } from 'react';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';

interface DrawerCreateClienteProps {
  show: boolean;
  onHide: () => void;
  onSuccess?: () => void;
}

const maskCpfCnpj = (value: string): string => {
  const cleaned = value.replace(/\D/g, '');
  if (cleaned.length <= 11) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  } else {
    return cleaned.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  }
};

export default function DrawerCreateCliente({ show, onHide, onSuccess }: DrawerCreateClienteProps) {
  const fetchWithAuth = useFetchWithAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|null>(null);
  const [success, setSuccess] = useState(false);
  const [contatoNome, setContatoNome] = useState('');
  const [cpfCnpjDisplay, setCpfCnpjDisplay] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  // Reset ao fechar
  if (!show && (contatoNome || cpfCnpjDisplay)) {
    setContatoNome('');
    setCpfCnpjDisplay('');
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    const form = formRef.current;
    if (!form) return;
    const formData = new FormData(form);
    
    // Validação condicional de contato
    const nomeContato = String(formData.get('contato_nome')).trim();
    if (nomeContato) {
      const ddd = String(formData.get('contato_ddd')).trim();
      const telefone = String(formData.get('contato_telefone')).trim();
      const email = String(formData.get('contato_email')).trim();
      
      if (!ddd || !telefone || !email) {
        setError('Se preencheu o nome, DDD, Telefone e Email são obrigatórios.');
        setLoading(false);
        return;
      }
    }

    // Remove máscara do CPF/CNPJ
    const cpfCnpj = String(formData.get('cpf_cnpj')).replace(/\D/g, '');

    // Monta payload
    const payload: any = {
      nome: formData.get('nome'),
      razao_social: formData.get('razao_social'),
      cpf_cnpj: cpfCnpj,
      tipo_pessoa: formData.get('tipo_pessoa'),
      contatos: nomeContato ? [
        {
          nome: nomeContato,
          tipo: formData.get('contato_tipo'),
          ddd: formData.get('contato_ddd'),
          telefone: formData.get('contato_telefone'),
          email: formData.get('contato_email'),
          notes: formData.get('contato_notes'),
        }
      ] : []
    };
    try {
      const response = await fetchWithAuth('/api/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        let errorMessage = 'Erro ao cadastrar cliente.';
        const text = await response.text();
        if (text) {
          try {
            const parsed = JSON.parse(text);
            errorMessage = parsed.error || parsed.message || errorMessage;
          } catch {
            errorMessage = text;
          }
        }
        throw new Error(errorMessage);
      }
      setSuccess(true);
      if (onSuccess) onSuccess();
      setTimeout(() => {
        setSuccess(false);
        setContatoNome('');
        setCpfCnpjDisplay('');
        onHide();
        if (form) form.reset();
      }, 1200);
    } catch (err: any) {
      setError(err.message || 'Erro ao cadastrar cliente.');
    } finally {
      setLoading(false);
    }
  };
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
        <form id="form-create-cliente" ref={formRef} onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Nome *</label>
              <input type="text" className="form-control" name="nome" required placeholder="Nome do cliente" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Razão Social</label>
              <input type="text" className="form-control" name="razao_social" placeholder="Razão social" />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">CPF/CNPJ *</label>
              <input 
                type="text" 
                className="form-control" 
                name="cpf_cnpj" 
                required 
                placeholder="CPF ou CNPJ"
                value={cpfCnpjDisplay}
                onChange={(e) => setCpfCnpjDisplay(maskCpfCnpj(e.target.value))}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Tipo de Pessoa *</label>
              <select className="form-select" name="tipo_pessoa" required>
                <option value="">Selecione</option>
                <option value="F">Física</option>
                <option value="J">Jurídica</option>
              </select>
            </div>
          </div>
          <hr />
          <h5>Contato Principal</h5>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Nome</label>
              <input 
                type="text" 
                className="form-control" 
                name="contato_nome" 
                placeholder="Nome do contato" 
                value={contatoNome}
                onChange={(e) => setContatoNome(e.target.value)}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Tipo {contatoNome && '*'}</label>
              <select className="form-select" name="contato_tipo" required={contatoNome ? true : false}>
                <option value="">Selecione</option>
                <option value="PRINCIPAL">Principal</option>
                <option value="SECUNDARIO">Secundário</option>
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <label className="form-label">DDD {contatoNome && '*'}</label>
              <input type="text" className="form-control" name="contato_ddd" placeholder="DDD" disabled={!contatoNome} />
            </div>
            <div className="col-md-3 mb-3">
              <label className="form-label">Telefone {contatoNome && '*'}</label>
              <input type="text" className="form-control" name="contato_telefone" placeholder="Telefone" disabled={!contatoNome} />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Email {contatoNome && '*'}</label>
              <input type="email" className="form-control" name="contato_email" placeholder="Email do contato" disabled={!contatoNome} />
            </div>
            <div className="col-12 mb-3">
              <label className="form-label">Notas</label>
              <textarea className="form-control" name="contato_notes" placeholder="Notas sobre o contato" />
            </div>
          </div>
          {error && <div className="alert alert-danger mt-2 mb-0 py-1">{error}</div>}
          {success && <div className="alert alert-success mt-2 mb-0 py-1">Cliente cadastrado com sucesso!</div>}
          <div className="border-top bg-body p-3 d-flex justify-content-end gap-2" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
            <button form="form-create-cliente" type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Salvando...' : 'Salvar'}</button>
            <button type="button" className="btn btn-secondary" onClick={onHide} disabled={loading}>Cancelar</button>
          </div>
        </form>
      </Offcanvas.Body>
    </Offcanvas>
  );
}
