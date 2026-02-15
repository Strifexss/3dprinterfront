import React from 'react';
import { ColumnDef } from '@tanstack/react-table';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from 'react-bootstrap';

type ColumnsOptions = {
  onDelete?: (cliente: Cliente) => void;
  onEdit?: (cliente: any) => void;
};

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

export const getColumns = ({ onDelete, onEdit }: ColumnsOptions = {}): ColumnDef<Cliente>[] => [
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
  {
    id: 'acoes',
    header: 'Ações',
    cell: info =>
      React.createElement(
        Dropdown as any,
        { align: 'end' },
        React.createElement(
          DropdownToggle as any,
          {
            id: `cliente-acoes-${info.row.original.id}`,
            variant: 'light',
            size: 'sm',
            className: 'btn-icon',
            'aria-label': 'Abrir ações do cliente',
          },
          React.createElement(IconifyIcon, {
            icon: 'lucide:menu',
            className: 'font-18',
          })
        ),
        React.createElement(
          DropdownMenu as any,
          null,
          React.createElement(
            DropdownItem as any,
            {
              as: 'button',
              type: 'button',
              onClick: () => onEdit?.(info.row.original),
            },
            'Editar'
          ),
          React.createElement(
            DropdownItem as any,
            {
              as: 'button',
              type: 'button',
              className: 'text-danger',
              onClick: () => onDelete?.(info.row.original),
            },
            'Excluir'
          )
        )
      ),
  },
];

export const columns = getColumns();
