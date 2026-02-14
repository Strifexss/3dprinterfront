"use client";
import { useCallback, useEffect, useState } from 'react';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';
import { Cliente } from './columns';

type ClientContact = {
  email?: string;
  ddd?: string;
  telefone?: string;
};

type ApiClient = {
  id: string;
  nome: string;
  deleted_at?: string | null;
  extras?: {
    cidade?: string;
  } | null;
  contatos?: ClientContact[];
};

type ClientsApiResponse = ApiClient[] | { data?: ApiClient[] };

const toPhone = (contact?: ClientContact): string => {
  if (!contact) {
    return '-';
  }

  if (contact.ddd && contact.telefone) {
    return `(${contact.ddd}) ${contact.telefone}`;
  }

  return contact.telefone ?? '-';
};

const mapApiClientToTableRow = (client: any): Cliente => {
  const primaryContact = client.contatos?.[0];
  return {
    id: client.id,
    nome: client.nome,
    razao_social: client.razao_social ?? '-',
    cpf_cnpj: client.cpf_cnpj ?? '-',
    tipo_pessoa: client.tipo_pessoa ?? '-',
    status: client.deleted_at ? 'Inativo' : 'Ativo',
    email: primaryContact?.email ?? '-',
    telefone: toPhone(primaryContact),
  };
};

const extractClients = (payload: ClientsApiResponse): ApiClient[] => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  return [];
};

export default function useClientes(filters?: { nome?: string; cpf_cnpj?: string; tipo_pessoa?: string }, reloadKey?: number) {
  const fetchWithAuth = useFetchWithAuth();
  const [clientesList, setClientesList] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchClientes = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Monta query string de filtros
      const params = new URLSearchParams();
      if (filters?.nome) params.append('nome', filters.nome);
      if (filters?.cpf_cnpj) params.append('cpf_cnpj', filters.cpf_cnpj);
      if (filters?.tipo_pessoa) params.append('tipo_pessoa', filters.tipo_pessoa);

      const url = '/api/clients' + (params.toString() ? `?${params.toString()}` : '');
      const response = await fetchWithAuth(url, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Não foi possível carregar os clientes.');
      }

      const payload = (await response.json()) as ClientsApiResponse;
      const normalizedClients = extractClients(payload).map(mapApiClientToTableRow);
      setClientesList(normalizedClients);
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : 'Erro ao carregar clientes.');
      setClientesList([]);
    } finally {
      setLoading(false);
    }
  }, [fetchWithAuth, filters?.nome, filters?.cpf_cnpj, filters?.tipo_pessoa, reloadKey]);

  useEffect(() => {
    void fetchClientes();
  }, [fetchClientes]);

  return { clientesList, loading, error, refetchClientes: fetchClientes };
}
