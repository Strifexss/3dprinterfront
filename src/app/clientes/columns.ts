import { ColumnDef } from '@tanstack/react-table';

export type Cliente = {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  status: string;
};

export const columns: ColumnDef<Cliente>[] = [
  {
    accessorKey: 'nome',
    header: 'Nome',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'telefone',
    header: 'Telefone',
  },
  {
    accessorKey: 'cidade',
    header: 'Cidade',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
];
