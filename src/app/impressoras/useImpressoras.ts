"use client";
import { useCallback, useEffect, useState } from 'react';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';
import type { Printer as Impressora } from '@/types/printer';

export type ImpressoraFilters = {
  name?: string;
  model?: string;
  manufacturer?: string;
  serial_number?: string;
  technology?: string;
  status?: string;
  location?: string;
};

type ApiPrinter = {
  id: number;
  user_id: number;
  name: string;
  model: string | null;
  manufacturer: string | null;
  serial_number: string | null;
  technology: string | null;
  acquisition_date: string | null;
  warranty_until: string | null;
  status: string | null;
  location: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

type PrintersApiResponse = ApiPrinter[] | { data?: ApiPrinter[] };

const extractPrinters = (payload: PrintersApiResponse): ApiPrinter[] => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  return [];
};

const mapApiPrinterToTableRow = (printer: ApiPrinter): Impressora => ({
  ...printer
});

export default function useImpressoras(filters?: ImpressoraFilters, reloadKey?: number) {
  const fetchWithAuth = useFetchWithAuth();
  const [impressorasList, setImpressorasList] = useState<Impressora[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchImpressoras = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (filters?.name) params.append('name', filters.name);
      if (filters?.model) params.append('model', filters.model);
      if (filters?.manufacturer) params.append('manufacturer', filters.manufacturer);
      if (filters?.serial_number) params.append('serial_number', filters.serial_number);
      if (filters?.technology) params.append('technology', filters.technology);
      if (filters?.status) params.append('status', filters.status);
      if (filters?.location) params.append('location', filters.location);

      const url = '/api/printers' + (params.toString() ? `?${params.toString()}` : '');
      const response = await fetchWithAuth(url, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Nao foi possivel carregar as impressoras.');
      }

      const payload = (await response.json()) as PrintersApiResponse;
      const normalizedPrinters = extractPrinters(payload).map(mapApiPrinterToTableRow);
      setImpressorasList(normalizedPrinters);
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : 'Erro ao carregar impressoras.');
      setImpressorasList([]);
    } finally {
      setLoading(false);
    }
  }, [
    fetchWithAuth,
    filters?.name,
    filters?.model,
    filters?.manufacturer,
    filters?.serial_number,
    filters?.technology,
    filters?.status,
    filters?.location,
    reloadKey,
  ]);

  useEffect(() => {
    void fetchImpressoras();
  }, [fetchImpressoras]);

  return { impressorasList, loading, error, refetchImpressoras: fetchImpressoras };
}
