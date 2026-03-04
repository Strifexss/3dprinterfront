'use client';
import { useCallback, useEffect, useState } from 'react';
import type { Product } from '@/types/product';
import { useFetchWithAuth } from '@/lib/fetchWithAuth';

export default function useProdutos(reloadKey?: number) {
  const [produtos, setProdutos] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchWithAuth = useFetchWithAuth();

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchWithAuth('/api/products');
      if (!res.ok) throw new Error('Erro ao buscar produtos');
      const data = await res.json();
      setProdutos(data);
    } catch (err: any) {
      setError(err.message || 'Erro desconhecido');
      setProdutos([]);
    } finally {
      setLoading(false);
    }
  }, [fetchWithAuth]);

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
