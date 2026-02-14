

const filtrosMock = [
  { label: 'Período: 01/02/2026 - 28/02/2026' },
  { label: 'Empresa: demais testes' },
  { label: 'Tipo: Pedido' },
];

export default function FiltrosAtivos() {
  return (
    <div className="d-flex align-items-center gap-2 mb-3 flex-wrap">
      <span className="text-secondary fw-medium">Filtros ativos:</span>
      {filtrosMock.map((f, i) => (
        <span
          key={i}
          className="bg-primary bg-opacity-10 text-primary rounded-pill px-2 py-1 fw-medium d-inline-flex align-items-center gap-2"
          style={{ fontSize: '0.85rem' }}
        >
          {f.label}
        </span>
      ))}
      <button
        className="btn p-0 m-0 text-primary fw-medium"
        style={{ fontSize: '0.95rem' }}
        onClick={() => { /* ação de limpar */ }}
      >
        Limpar todos
      </button>
    </div>
  );
}
