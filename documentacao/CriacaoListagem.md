# Documentação: Como Criar uma Listagem de Clientes (Atualizada)

Esta documentação descreve o padrão visual, estrutura de pastas, uso de componentes, integração com API e mapeamento dos campos para criar uma listagem de clientes. Use este padrão para facilitar a criação de novas telas.

## Estrutura de Pastas

```
src/
  app/
    clientes/
      components/
        Drawer.tsx         # Drawer lateral para filtros
        header.tsx         # Header com título, botão Novo Cliente e botão Filtros
      clientes.module.css  # Estilos específicos da página de clientes
      data.ts              # Dados mocados para a listagem
      columns.ts           # Definição das colunas da tabela (campos: nome, razão social, cpf/cnpj, tipo pessoa, status, email, telefone)
      useClientes.ts       # Hook para manipulação dos dados (integração real com API)
      page.tsx             # Página principal da listagem
  components/
    ClientesTable.tsx      # Componente de tabela reutilizável para clientes
```

## Componentes e Funções

### 1. **Header** (`clientes/components/header.tsx`)
- Exibe o título da página ("Clientes").
- Botão "Novo Cliente": para futuras ações de cadastro.
- Botão "Filtros": abre o Drawer lateral de filtros.
- Recebe a prop `onOpenFilters` para controlar a abertura do Drawer.

### 2. **Drawer** (`clientes/components/Drawer.tsx`)
- Drawer lateral (Offcanvas) que aparece da direita para a esquerda.
- Usado para exibir filtros avançados.
- Recebe as props `show` (boolean) e `onHide` (função para fechar).
- O conteúdo do filtro pode ser adicionado dentro do `<Offcanvas.Body>`.
- O restante da tela fica com efeito de blur enquanto o Drawer está aberto.

### 3. **ClientesTable** (`components/ClientesTable.tsx`)
- Componente de tabela reutilizável para exibir os dados dos clientes.
- Recebe as colunas e os dados via props.
- Utiliza o componente `ReactTable` (TanStack Table) para renderização.
- Exibe os campos retornados pela API: nome, razão social, cpf/cnpj, tipo pessoa, status, email, telefone.

### 4. **useClientes** (`clientes/useClientes.ts`)
- Hook React responsável por buscar a lista de clientes da API (`/api/clients`).
- Faz o mapeamento dos campos da API para o modelo usado na tabela.
- Exemplo de mapeamento:
  ```ts
  // Retorno da API:
  // [
  //   { id, nome, razao_social, cpf_cnpj, tipo_pessoa, status, contatos: [{ email, telefone }] }
  // ]
  // Mapeamento:
  {
    id: client.id,
    nome: client.nome,
    razao_social: client.razao_social ?? '-',
    cpf_cnpj: client.cpf_cnpj ?? '-',
    tipo_pessoa: client.tipo_pessoa ?? '-',
    status: client.deleted_at ? 'Inativo' : 'Ativo',
    email: primaryContact?.email ?? '-',
    telefone: toPhone(primaryContact),
  }
  ```

### 5. **columns** (`clientes/columns.ts`)
- Define as colunas exibidas na tabela de clientes.
- Cada coluna tem um `accessorKey` (campo do dado) e um `header` (nome exibido).
- Exemplo:
  ```ts
  export const columns = [
    { accessorKey: 'nome', header: 'Nome' },
    { accessorKey: 'razao_social', header: 'Razão Social' },
    { accessorKey: 'cpf_cnpj', header: 'CPF/CNPJ' },
    { accessorKey: 'tipo_pessoa', header: 'Tipo', cell: info => info.getValue() === 'F' ? 'Física' : 'Jurídica' },
    { accessorKey: 'status', header: 'Status' },
    { accessorKey: 'email', header: 'Email' },
    { accessorKey: 'telefone', header: 'Telefone' },
  ];
  ```

### 6. **Integração com API**
- A listagem de clientes utiliza a rota `/api/clients` para buscar os dados reais.
- O hook `useClientes` faz a requisição e mapeia os campos para o modelo da tabela.
- Exemplo de chamada:
  ```ts
  const response = await fetchWithAuth('/api/clients', { method: 'GET', credentials: 'include' });
  ```

### 7. **Estilos** (`clientes/clientes.module.css`)
- Contém estilos para o efeito de blur quando o Drawer está aberto.
- Exemplo:
  ```css
  .blurred-content {
    filter: blur(4px);
    pointer-events: none;
    user-select: none;
  }
  ```

### 8. **Página Principal** (`clientes/page.tsx`)
- Componente principal que monta a tela:
  - Usa o layout padrão (`MainLayout`).
  - Renderiza o `Header`.
  - Controla o estado de abertura do Drawer.
  - Renderiza o Drawer de filtros.
  - Renderiza a tabela de clientes dentro de um card branco.
  - Aplica blur no conteúdo quando o Drawer está aberto.

## O que deve ter em uma listagem básica
- Título da página.
- Botão "Novo Cliente" (ação futura).
- Botão "Filtros" para abrir Drawer lateral.
- Drawer lateral para filtros (pode ser expandido com formulário).
- Tabela de dados com colunas relevantes.
- Busca e paginação (opcional, mas recomendado).
- Layout limpo, com área branca (card) para a tabela.
- Efeito de blur no conteúdo ao abrir o Drawer.

## Exemplo de Uso Real

```tsx
import ClientesTable from '@/components/ClientesTable';
import Header from './components/header';
import Drawer from './components/Drawer';
import styles from './clientes.module.css';

export default function ClientesPage() {
  const [showDrawer, setShowDrawer] = useState(false);
  return (
    <MainLayout>
      <Header onOpenFilters={() => setShowDrawer(true)} />
      <Drawer show={showDrawer} onHide={() => setShowDrawer(false)} />
      <div className={showDrawer ? styles['blurred-content'] : ''}>
        <section className="card p-3 border-0 shadow-sm">
          <ClientesTable />
        </section>
      </div>
    </MainLayout>
  );
}
```


---

**Resumo:**
- Use componentes reutilizáveis.
- Defina as colunas conforme os campos da API.
- Faça o mapeamento dos dados no hook.
- Utilize rotas de API reais.
- Siga o padrão visual para todas as telas de listagem.

Assim, novas telas de listagem podem ser criadas rapidamente, mantendo consistência e facilitando manutenção.
