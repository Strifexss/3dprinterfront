import React from 'react';
import { ColumnDef } from '@tanstack/react-table';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from 'react-bootstrap';
import type { Product } from '@/types/product';

export type ProdutosColumnsOptions = {
  onDelete?: (produto: Product) => void;
  onEdit?: (produto: Product) => void;
};

export const getColumns = ({ onDelete, onEdit }: ProdutosColumnsOptions = {}): ColumnDef<Product>[] => [
  {
    accessorKey: 'sku',
    header: 'SKU',
  },
  {
    accessorKey: 'name',
    header: 'Nome',
  },
  {
    accessorKey: 'material',
    header: 'Material',
    cell: info => info.getValue() || '-',
  },
  {
    accessorKey: 'color',
    header: 'Cor',
    cell: info => info.getValue() || '-',
  },
  {
    accessorKey: 'unit',
    header: 'Unidade',
    cell: info => info.getValue() || '-',
  },
  {
    accessorKey: 'stock',
    header: 'Estoque Atual',
  },
  {
    accessorKey: 'min_stock',
    header: 'Estoque Mínimo',
  },
  {
    accessorKey: 'is_active',
    header: 'Status',
    cell: info =>
      React.createElement(
        'span',
        {
          className: info.getValue() ? 'badge bg-success' : 'badge bg-danger',
        },
        info.getValue() ? 'Ativo' : 'Inativo'
      ),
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
            id: `produto-acoes-${info.row.original.id}`,
            variant: 'light',
            size: 'sm',
            className: 'btn-icon',
            'aria-label': 'Abrir ações do produto',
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
