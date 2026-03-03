import { useCallback, useEffect, useState } from 'react';
import type { ProductGroup } from '@/types/product-group';

export default function useProductGroups(shouldFetch: boolean) {
  const [data, setData] = useState<ProductGroup[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProductGroups = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/product-groups');
      if (!res.ok) throw new Error('Erro ao buscar grupos');
      const result = await res.json();
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Erro desconhecido');
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (shouldFetch) {
      fetchProductGroups();
    }
  }, [shouldFetch, fetchProductGroups]);

  return { data, loading, error, refetch: fetchProductGroups };
}
