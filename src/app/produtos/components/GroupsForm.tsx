import { FormEvent, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { ThemeSettings, useThemeContext } from '@/common/context/useThemeContext';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';

interface GroupsFormProps {
    onSuccess?: () => void;
}

export default function GroupsForm({ onSuccess }: GroupsFormProps) {
    const formRef = useRef<HTMLFormElement>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fetchWithAuth = useFetchWithAuth();
    const { settings } = useThemeContext();

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        setError(null);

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
            const response = await fetchWithAuth('/api/product-groups', {
                method: 'POST',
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

            toast.success('Grupo cadastrado com sucesso!', {
                theme: settings.theme === ThemeSettings.theme.dark ? 'dark' : 'light',
                position: 'top-center',
                autoClose: 3000,
            });

            form.reset();
            if (onSuccess) onSuccess();
        } catch (err: any) {
            setError(err.message || 'Erro ao salvar grupo.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form ref={formRef} onSubmit={handleSubmit} className="mb-4 flex flex-row md:flex-row gap-2 items-end">
            <div className="flex-1">
                <label className="form-label mb-1">Nome</label>
                <input type="text" name="name" className="form-control" placeholder="Nome do grupo" required />
            </div>
            <div className="flex-1">
                <label className="form-label mb-1">Descrição</label>
                <input type="text" name="description" className="form-control" placeholder="Descrição" required />
            </div>
            <div className="flex items-center gap-2 mb-2 md:mb-0">
                <input type="checkbox" id="ativo" name="is_active" className="form-check-input" defaultChecked />
                <label htmlFor="ativo" className="form-check-label">Ativo</label>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar'}
            </button>
            {error ? <div className="text-danger small">{error}</div> : null}
        </form>
    );
}
