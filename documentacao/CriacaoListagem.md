# Documentação: Como Criar uma Listagem de Clientes (Atualizada)

Esta documentação descreve o padrao visual, estrutura de pastas, uso de componentes, integracao com API e mapeamento dos campos para criar uma listagem de clientes. Use este padrao para facilitar a criacao de novas telas.

## Estrutura de Pastas

```
src/
  app/
    clientes/
      components/
        ClientesListagem.tsx    # Conteudo da listagem (filtros ativos + card da tabela)
        Drawer.tsx              # Drawer lateral para filtros
        DrawerCreateCliente.tsx # Drawer de criacao (Offcanvas)
        FormCreateCliente.tsx   # Formulario e logica de submit
        header.tsx              # Header com titulo, botao Novo Cliente e botao Filtros
      clientes.module.css       # Estilos especificos da pagina de clientes
      columns.ts                # Definicao das colunas da tabela (campos: nome, razao social, cpf/cnpj, tipo pessoa, status, email, telefone)
      useClientes.ts            # Hook para manipulacao dos dados (integracao real com API)
      page.tsx                  # Pagina principal da listagem
  components/
    ClientesTable.tsx      # Componente de tabela reutilizável para clientes
    FiltrosAtivos.tsx       # Chips com filtros ativos + botao limpar
```

## Componentes e Funções

### 1. **Header** (`clientes/components/header.tsx`)
- Exibe o titulo da pagina ("Clientes").
- Botao "Novo Cliente": abre o Drawer de criacao.
- Botao "Filtros": abre o Drawer lateral de filtros.
- Recebe as props `onOpenCreate` e `onOpenFilters`.

### 2. **Drawer (Filtros)** (`clientes/components/Drawer.tsx`)
- Drawer lateral (Offcanvas) que aparece da direita para a esquerda.
- Usado para filtros (nome, CPF/CNPJ, tipo de pessoa).
- Recebe `show`, `onHide` e `onFilter`.
- Ao enviar, propaga filtros e fecha o drawer.

### 3. **ClientesListagem** (`clientes/components/ClientesListagem.tsx`)
- Componente que centraliza o conteudo da listagem.
- Renderiza `FiltrosAtivos` e o card com `ClientesTable`.
- Aplica o blur no conteudo quando `showDrawer` esta ativo.


### 4. **ClientesTable** (`components/ClientesTable.tsx`)
- Componente de tabela reutilizável para exibir os dados dos clientes.
- Recebe `filters` e `reloadKey` para refazer a busca.
- Utiliza `ReactTable` para renderização.
- Exibe campos retornados pela API: nome, razão social, cpf/cnpj, tipo pessoa, status, email, telefone.
- Possui coluna de ações (Editar/Excluir) com menu dropdown.
- Permite edição inline via Drawer e exclusão com confirmação modal.
- Feedback visual com Toast para sucesso/erro.

### 5. **useClientes** (`clientes/useClientes.ts`)
- Hook React responsavel por buscar a lista de clientes da API (`/api/clients`).
- Aceita `filters` e `reloadKey` para atualizar resultados.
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

### 6. **columns** (`clientes/columns.ts`)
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

### 7. **Integracao com API**
- A listagem de clientes utiliza a rota `/api/clients` para buscar os dados reais.
- O hook `useClientes` faz a requisicao e mapeia os campos para o modelo da tabela.
- Exemplo de chamada:
  ```ts
  const response = await fetchWithAuth('/api/clients', { method: 'GET', credentials: 'include' });
  ```

### 8. **Estilos** (`clientes/clientes.module.css`)
- Contem estilos para o efeito de blur quando o Drawer esta aberto.
- Exemplo:
  ```css
  .blurred-content {
    filter: blur(4px);
    pointer-events: none;
    user-select: none;
  }
  ```

### 9. **Drawer de Criacao** (`clientes/components/DrawerCreateCliente.tsx`)
- Offcanvas que abre por baixo para cadastro rapido.
- Recebe `show`, `onHide` e `onSuccess`.
- Renderiza o `FormCreateCliente`.

### 10. **FormCreateCliente** (`clientes/components/FormCreateCliente.tsx`)
- Contem o formulario e a logica de submit.
- Faz validacao condicional do contato.
- Envia `POST /api/clients` e em caso de sucesso chama `onSuccess`.

### 11. **Pagina Principal** (`clientes/page.tsx`)
- Componente principal que monta a tela:
  - Usa o layout padrao (`MainLayout`).
  - Renderiza o `Header`.
  - Controla o estado de abertura dos drawers.
  - Renderiza o Drawer de filtros e o Drawer de criacao.
  - Renderiza `ClientesListagem` com filtros e `reloadKey`.

## O que deve ter em uma listagem basica

- Título da página.
- Botão "Novo Cliente" para abrir o drawer de criação.
- Botão "Filtros" para abrir drawer lateral.
- Drawer lateral para filtros com submit e limpar.
- Drawer de criação com formulário e submit.
- Tabela de dados com colunas:
  - Nome
  - Razão Social
  - CPF/CNPJ
  - Tipo de Pessoa
  - Status (Ativo/Inativo)
  - Email
  - Telefone
  - Ações (Editar/Excluir)
- Menu de ações por linha (dropdown).
- Edição inline via Drawer.
- Exclusão com confirmação modal.
- Feedback visual (Toast) para sucesso/erro.
- Layout limpo, com área branca (card) para a tabela.
- Efeito de blur no conteúdo ao abrir o drawer de filtros.
- Filtros ativos exibidos como chips.
- Integração com API para GET, POST e PUT (edição).

## Rota e Navegacao

- Rota da listagem: `app/clientes/page.tsx` (URL `/clientes`).
- Endpoints usados:
  - `GET /api/clients` para listar.
  - `POST /api/clients` para criar.
  - `PUT /api/clients/{id}` para editar.
  - `DELETE /api/clients/{id}` para excluir.

## Exemplo de Uso Real

```tsx
import Header from './components/header';
import Drawer from './components/Drawer';
import DrawerCreateCliente from './components/DrawerCreateCliente';
import ClientesListagem from './components/ClientesListagem';

export default function ClientesPage() {
  const [showDrawer, setShowDrawer] = useState(false);
  const [showCreateDrawer, setShowCreateDrawer] = useState(false);
  const [filters, setFilters] = useState({});
  const [reloadKey, setReloadKey] = useState(0);
  return (
    <MainLayout>
      <main className="d-flex flex-column gap-2">
        <Header
          onOpenFilters={() => setShowDrawer(true)}
          onOpenCreate={() => setShowCreateDrawer(true)}
        />
        <Drawer show={showDrawer} onHide={() => setShowDrawer(false)} onFilter={setFilters} />
        <DrawerCreateCliente
          show={showCreateDrawer}
          onHide={() => setShowCreateDrawer(false)}
          onSuccess={() => setReloadKey((prev) => prev + 1)}
        />
        {/* DrawerCreateCliente também é usado para edição, passando cliente e modoEdicao=true */}
        <ClientesListagem
          showDrawer={showDrawer}
          filters={filters}
          onClearFilters={() => setFilters({})}
          reloadKey={reloadKey}
        />
      </main>
    </MainLayout>
  );
}
```


---

**Resumo:**

- Use componentes reutilizáveis.
- Defina as colunas conforme os campos da API.
- Faça o mapeamento dos dados no hook.
- Utilize rotas de API reais (GET, POST, PUT, DELETE).
- Siga o padrão visual para todas as telas de listagem.
- Implemente ações de edição e exclusão.
- Exiba feedback visual para o usuário.
- Mostre filtros ativos e permita limpar.

Assim, novas telas de listagem podem ser criadas rapidamente, mantendo consistencia e facilitando manutencao.
