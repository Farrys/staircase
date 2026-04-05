import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { GalleryItem } from '@/types';

export function useGallery(limit?: number, enabled = true) {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(enabled);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    let query = supabase.from('gallery').select('*').order('created_at', { ascending: false });
    if (limit) query = query.limit(limit);
    const { data, error } = await query;
    if (error) console.error(error);
    setItems(data ?? []);
    setLoading(false);
  }, [limit]);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }

    void fetchItems();
  }, [enabled, fetchItems]);

  return { items, loading, refetch: fetchItems };
}
