import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export interface TodayLostItem {
  id: number;
  label: string;
  itemCount: number;
}

export const useTodayLost = () => {
  const [lostItems, setLostItems] = useState<TodayLostItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodayLost = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.get('/lost/today');
      setLostItems(response.data);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch today\'s lost items';
      setError(errorMessage);
      console.error('Error fetching today\'s lost items:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodayLost();
  }, [fetchTodayLost]);

  const refreshLostItems = useCallback(() => {
    fetchTodayLost();
  }, [fetchTodayLost]);

  return {
    lostItems,
    loading,
    error,
    refreshLostItems,
  };
};
