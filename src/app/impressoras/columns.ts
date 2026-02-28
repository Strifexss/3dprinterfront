import React from 'react';

import { ColumnDef } from '@tanstack/react-table';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from 'react-bootstrap';
import type { Printer as Impressora } from '@/types/printer';

type ColumnsOptions = {
  onDelete?: (impressora: Impressora) => void;
  onEdit?: (impressora: Impressora) => void;
};

export const getColumns = ({ onDelete, onEdit }: ColumnsOptions = {}): ColumnDef<Impressora>[] => [
  {
    accessorKey: 'name',
    header: 'Nome',
  },
  {
    accessorKey: 'model',
    header: 'Modelo',
    cell: (info) => info.getValue() || '-',
  },
  {
    accessorKey: 'manufacturer',
    header: 'Fabricante',
    cell: (info) => info.getValue() || '-',
  },
  {
    accessorKey: 'serial_number',
    header: 'Numero de serie',
    cell: (info) => info.getValue() || '-',
  },
  {
    accessorKey: 'technology',
    header: 'Tecnologia',
    cell: (info) => info.getValue() || '-',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: (info) => info.getValue() || '-',
  },
  {
    accessorKey: 'location',
    header: 'Local',
    cell: (info) => info.getValue() || '-',
  },
  {
    id: 'acoes',
    header: 'Ações',
    cell: (info) =>
      React.createElement(
        Dropdown as any,
        { align: 'end' },
        React.createElement(
          DropdownToggle as any,
          {
            id: `impressora-acoes-${info.row.original.id}`,
            variant: 'light',
            size: 'sm',
            className: 'btn-icon',
            'aria-label': 'Abrir acoes da impressora',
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
