# Documentação: Como Criar uma Listagem Básica de Clientes (Visual)

Esta documentação descreve o padrão visual, estrutura de pastas e o uso dos componentes para criar uma listagem básica de clientes no projeto.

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
      columns.ts           # Definição das colunas da tabela
      useClientes.ts       # Hook para manipulação dos dados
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
- Utiliza o componente `ReactTable` (baseado em TanStack Table) para renderização.
- Suporta busca, paginação e customização de cabeçalho.

### 4. **useClientes** (`clientes/useClientes.ts`)
- Hook React responsável por fornecer a lista de clientes (mocado em `data.ts`).
- Pode ser expandido para buscar dados reais ou manipular a lista.

### 5. **columns** (`clientes/columns.ts`)
- Define as colunas que serão exibidas na tabela de clientes.
- Cada coluna tem um `accessorKey` (campo do dado) e um `header` (nome exibido).

### 6. **data** (`clientes/data.ts`)
- Dados mocados para exibição inicial da tabela.
- Estrutura de exemplo:
  ```ts
  [
    { id: 1, nome: 'João', email: '...', ... },
    ...
  ]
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

## Exemplo de Uso

```tsx
<MainLayout>
  <Header onOpenFilters={...} />
  <Drawer show={...} onHide={...} />
  <div className={showDrawer ? styles['blurred-content'] : ''}>
    <section className="card p-3 border-0 shadow-sm">
      <ClientesTable />
    </section>
  </div>
</MainLayout>
```

---

Siga este padrão para criar outras listagens no sistema, garantindo consistência visual e facilidade de manutenção.
