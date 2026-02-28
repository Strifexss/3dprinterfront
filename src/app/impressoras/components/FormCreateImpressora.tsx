import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { ThemeSettings, useThemeContext } from '@/common/context/useThemeContext';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';
import useUser from '@/hooks/useUser';

export type ImpressoraEdicao = {
  id?: string;
  name?: string | null;
  model?: string | null;
  manufacturer?: string | null;
  serial_number?: string | null;
  technology?: string | null;
  acquisition_date?: string | null;
  warranty_until?: string | null;
  status?: string | null;
  location?: string | null;
  notes?: string | null;
};

interface FormCreateImpressoraProps {
  show: boolean;
  onHide: () => void;
  onSuccess?: () => void;
  impressora?: ImpressoraEdicao | null;
  modoEdicao?: boolean;
}

const toDateInputValue = (value?: string | null) => {
  if (!value) return '';
  return String(value).slice(0, 10);
};

export default function FormCreateImpressora({
  show,
  onHide,
  onSuccess,
  impressora,
  modoEdicao,
}: FormCreateImpressoraProps) {
  const { settings } = useThemeContext();
  const fetchWithAuth = useFetchWithAuth();
  const { data: user } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const resetForm = () => {
    setError(null);
    setSuccess(false);
    if (formRef.current) {
      formRef.current.reset();
    }
  };

  useEffect(() => {
    if (!show) {
      resetForm();
    } else if (modoEdicao && impressora && formRef.current) {
      const form = formRef.current;
      const setFieldValue = (fieldName: string, value: string) => {
        const field = form.elements.namedItem(fieldName) as
          | HTMLInputElement
          | HTMLSelectElement
          | HTMLTextAreaElement
          | null;
        if (field) {
          field.value = value;
        }
      };

      setFieldValue('name', impressora.name || '');
      setFieldValue('model', impressora.model || '');
      setFieldValue('manufacturer', impressora.manufacturer || '');
      setFieldValue('serial_number', impressora.serial_number || '');
      setFieldValue('technology', impressora.technology || '');
      setFieldValue('acquisition_date', toDateInputValue(impressora.acquisition_date));
      setFieldValue('warranty_until', toDateInputValue(impressora.warranty_until));
      setFieldValue('status', impressora.status || '');
      setFieldValue('location', impressora.location || '');
      setFieldValue('notes', impressora.notes || '');
    }
  }, [show, modoEdicao, impressora]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const form = formRef.current;
    if (!form) {
      setLoading(false);
      return;
    }

    const userId = user?.id ? String(user.id) : '';
    console.log(user)
    if (!userId) {
      setError('Nao foi possivel identificar o usuario logado.');
      setLoading(false);
      return;
    }

    const formData = new FormData(form);
    const payload = {
      user_id: userId,
      name: formData.get('name'),
      model: formData.get('model') || null,
      manufacturer: formData.get('manufacturer') || null,
      serial_number: formData.get('serial_number') || null,
      technology: formData.get('technology') || null,
      acquisition_date: formData.get('acquisition_date') || null,
      warranty_until: formData.get('warranty_until') || null,
      status: formData.get('status') || null,
      
      location: formData.get('location') || null,
      notes: formData.get('notes') || null,
    };

    try {
      let url = '/api/printers';
      let method = 'POST';
      if (modoEdicao && impressora?.id) {
        url = `/api/printers/${impressora.id}`;
        method = 'PUT';
      }

      const response = await fetchWithAuth(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let errorMessage = 'Erro ao salvar impressora.';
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
      toast.success(modoEdicao ? 'Impressora editada com sucesso!' : 'Impressora cadastrada com sucesso!', {
        theme: settings.theme === ThemeSettings.theme.dark ? 'dark' : 'light',
        position: 'top-center',
        autoClose: 3000,
      });
      if (onSuccess) onSuccess();
      resetForm();
      onHide();
    } catch (err: any) {
      setError(err.message || 'Erro ao salvar impressora.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form id="form-create-impressora" ref={formRef} onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Nome *</label>
          <input type="text" className="form-control" name="name" required placeholder="Nome da impressora" />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Modelo</label>
          <input type="text" className="form-control" name="model" placeholder="Modelo" />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Fabricante</label>
          <input type="text" className="form-control" name="manufacturer" placeholder="Fabricante" />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Numero de serie</label>
          <input type="text" className="form-control" name="serial_number" placeholder="Numero de serie" />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Tecnologia</label>
          <select className="form-select" name="technology">
            <option value="">Selecione</option>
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
        <div className="col-md-3 mb-3">
          <label className="form-label">Aquisicao</label>
          <input type="date" className="form-control" name="acquisition_date" />
        </div>
        <div className="col-md-3 mb-3">
          <label className="form-label">Garantia ate</label>
          <input type="date" className="form-control" name="warranty_until" />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">Status</label>
          <input type="text" className="form-control" name="status" placeholder="Status" />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">Local</label>
          <input type="text" className="form-control" name="location" placeholder="Local" />
        </div>
        <div className="col-12 mb-3">
          <label className="form-label">Notas</label>
          <textarea className="form-control" name="notes" placeholder="Notas" />
        </div>
      </div>
      {error && <div className="alert alert-danger mt-2 mb-0 py-1">{error}</div>}
      {success && <div className="alert alert-success mt-2 mb-0 py-1">Impressora salva com sucesso!</div>}
      <div
        className="border-top bg-body p-3 d-flex justify-content-end gap-2"
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}
      >
        <button form="form-create-impressora" type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Salvando...' : 'Salvar'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onHide} disabled={loading}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
