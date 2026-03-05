'use client';
import { useCallback, useEffect, useState } from 'react';
import type { Product } from '@/types/product';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';

export default function useProdutos(reloadKey?: number, filters?: Partial<Product>) {
  const [produtos, setProdutos] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchWithAuth = useFetchWithAuth();

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const queryString = filters 
        ? new URLSearchParams(
            Object.entries(filters)
              .filter(([_, value]) => value !== undefined && value !== null && value !== '')
              .map(([key, value]) => [key, String(value)])
          ).toString()
        : '';
      console.log('Fazendo requisição com filtros:', filters);
      console.log('Query string:', queryString);
      const res = await fetchWithAuth(`/api/products?${queryString}`);
      if (!res.ok) throw new Error('Erro ao buscar produtos');
      const data = await res.json();
      setProdutos(data);
    } catch (err: any) {
      setError(err.message || 'Erro desconhecido');
      setProdutos([]);
    } finally {
      setLoading(false);
    }
  }, [fetchWithAuth, filters]);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  useEffect(() => {
    if (reloadKey !== undefined) {
      void refetch();
    }
  }, [reloadKey, refetch]);

  return { produtos, loading, error, refetch };
}
