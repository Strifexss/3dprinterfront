import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';

import { ThemeSettings, useThemeContext } from '@/common/context/useThemeContext';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';

interface FormCreateProductGroupProps {
  show: boolean;
  onHide: () => void;
  onSuccess?: () => void;
  group?: any | null;
  modoEdicao?: boolean;
}

export default function FormCreateProductGroup({
  show,
  onHide,
  onSuccess,
  group,
  modoEdicao,
}: FormCreateProductGroupProps) {

  const { settings } = useThemeContext();
  const fetchWithAuth = useFetchWithAuth();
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
    } else if (modoEdicao && group && formRef.current) {
      const form = formRef.current;
      const setFieldValue = (fieldName: string, value: string | boolean | number) => {
        const field = form.elements.namedItem(fieldName) as
          | HTMLInputElement
          | HTMLSelectElement
          | HTMLTextAreaElement
          | null;
        if (field) {
          if (field.type === 'checkbox') {
            (field as HTMLInputElement).checked = Boolean(value);
          } else {
            field.value = value?.toString() ?? '';
          }
        }
      };
      setFieldValue('name', group.name || '');
      setFieldValue('description', group.description || '');
      setFieldValue('is_active', group.is_active ?? true);
    }
  }, [show, modoEdicao, group]);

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

    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      description: formData.get('description'),
      is_active: formData.get('is_active') === 'on',
    };

    try {
      let url = '/api/product-groups';
      let method = 'POST';
      if (modoEdicao && group?.id) {
        url = `/api/product-groups/${group.id}`;
        method = 'PUT';
      }

      const response = await fetchWithAuth(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let errorMessage = 'Erro ao salvar grupo.';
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
      toast.success(modoEdicao ? 'Grupo editado com sucesso!' : 'Grupo cadastrado com sucesso!', {
        theme: settings.theme === ThemeSettings.theme.dark ? 'dark' : 'light',
        position: 'top-center',
        autoClose: 3000,
      });
      if (onSuccess) onSuccess();
      resetForm();
      onHide();
    } catch (err: any) {
      setError(err.message || 'Erro ao salvar grupo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form id="form-create-product-group" ref={formRef} onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Nome *</label>
          <input type="text" className="form-control" name="name" required placeholder="Nome do grupo" />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Descrição *</label>
          <input type="text" className="form-control" name="description" required placeholder="Descrição do grupo" />
        </div>
        <div className="col-md-4 mb-3 d-flex align-items-center">
          <input type="checkbox" className="form-check-input me-2" name="is_active" defaultChecked />
          <label className="form-check-label">Ativo</label>
        </div>
      </div>
      {error && <div className="alert alert-danger mt-2 mb-0 py-1">{error}</div>}
      {success && <div className="alert alert-success mt-2 mb-0 py-1">Grupo salvo com sucesso!</div>}
      <div
        className="border-top bg-body p-3 d-flex justify-content-end gap-2"
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}
      >
        <button form="form-create-product-group" type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Salvando...' : 'Salvar'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onHide} disabled={loading}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
