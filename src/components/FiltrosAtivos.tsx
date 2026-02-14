
interface FiltrosAtivosProps {
  filtros: { nome?: string; cpf_cnpj?: string; tipo_pessoa?: string };
  onClear: () => void;
}

export default function FiltrosAtivos({ filtros, onClear }: FiltrosAtivosProps) {
  const ativos = Object.entries(filtros).filter(([_, v]) => v);
  if (ativos.length === 0) return null;
  return (
    <div className="d-flex align-items-center gap-2 mb-3 flex-wrap">
      <span className="text-secondary fw-medium">Filtros ativos:</span>
      {ativos.map(([k, v]) => (
        <span
          key={k}
          className="bg-primary bg-opacity-10 text-primary rounded-pill px-2 py-1 fw-medium d-inline-flex align-items-center gap-2"
          style={{ fontSize: '0.85rem' }}
        >
          {k}: {v}
        </span>
      ))}
      <button
        className="btn p-0 m-0 text-primary fw-medium"
        style={{ fontSize: '0.95rem' }}
        onClick={onClear}
      >
        Limpar todos
      </button>
    </div>
  );
}
