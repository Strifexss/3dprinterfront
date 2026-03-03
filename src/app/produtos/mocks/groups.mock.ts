export interface ProductGroup {
  id: string;
  tenant_id: string;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const groups: ProductGroup[] = [
  {
    id: '961006c8-b2a3-47c5-a734-101b205dd27f',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Filamentos',
    description: 'Todos os filamentos plásticos (PLA, ABS, PETG, Nylon, TPU, etc.) para impressoras FDM',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
  {
    id: '84e32642-f125-47e0-8586-6d8902cde324',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Resinas',
    description: 'Materiais líquidos para impressoras SLA, DLP, etc.',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
  {
    id: '55ae9e7d-52b6-47c6-94ec-98c8f3c17f74',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Peças',
    description: 'Componentes e peças de reposição para impressoras (hotend, motor, placa, sensor, etc.)',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
  {
    id: '58c47029-3cf0-4630-919a-0a6e3ce149ab',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Consumíveis',
    description: 'Produtos de uso recorrente (spray aderente, fita, desengraxante, lubrificante, etc.)',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
  {
    id: 'd3758d6b-e23a-49a9-9472-1ffc1bdd6951',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Ferramentas',
    description: 'Alicates, pinças, espátulas, chaves, instrumentos de medição — para manutenção ou uso',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
  {
    id: 'e4d41224-3e61-45fa-93bf-8385ebad0912',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Embalagens',
    description: 'Caixas, plásticos bolha, sacos zip, proteções — itens usados na expedição de peças',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
  {
    id: '60273f07-6c4b-4842-bdf3-ee9fa68895a8',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Produtos Acabados',
    description: 'Peças impressas prontas e armazenadas para entrega ou venda',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
  {
    id: 'f7d2b8f3-da0b-43ef-bbb6-f4f40ac312b7',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Acessórios Diversos',
    description: 'Peças não essenciais, upgrades, complementos para impressoras ou área de trabalho',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
  {
    id: 'aac445e1-c632-4405-ab0f-b463db0d6fbf',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Químicos',
    description: 'Solventes, álcool isopropílico, limpa bico, etc. para limpeza e pós-processamento',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
  {
    id: 'b6d27591-cb71-402f-84e0-470b6754062f',
    tenant_id: '7b4163eb-76c3-4ac4-a3be-4c6c7ddf9cca',
    name: 'Materiais Especiais',
    description: 'Materiais avançados ou especializados como filamentos compostos, fibra de carbono, etc.',
    is_active: true,
    created_at: '2026-03-01T11:42:17.000000Z',
    updated_at: '2026-03-01T11:42:17.000000Z',
  },
];
