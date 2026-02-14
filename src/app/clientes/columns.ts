import { ColumnDef } from '@tanstack/react-table';

export type Cliente = {
  id: string;
  nome: string;
  razao_social: string | null;
  cpf_cnpj: string;
  tipo_pessoa: string;
  status: string;
  email: string;
  telefone: string;
};

export const columns: ColumnDef<Cliente>[] = [
  {
    accessorKey: 'nome',
    header: 'Nome',
  },
  {
    accessorKey: 'razao_social',
    header: 'Razão Social',
    cell: info => info.getValue() || '-',
  },
  {
    accessorKey: 'cpf_cnpj',
    header: 'CPF/CNPJ',
  },
  {
    accessorKey: 'tipo_pessoa',
    header: 'Tipo',
    cell: info => info.getValue() === 'F' ? 'Física' : 'Jurídica',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'telefone',
    header: 'Telefone',
  },
];
