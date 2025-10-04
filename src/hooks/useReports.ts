import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Report } from '../types';

export const useReports = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await api.get('/reports/today');
      console.log('📊 Reports fetched successfully:', response.data);
      
      setReports(response.data);
    } catch (err: any) {
      console.error('❌ Error fetching reports:', err);
      setError(err.response?.data?.message || 'Erreur lors de la récupération des rapports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const refreshReports = () => {
    fetchReports();
  };

  return {
    reports,
    loading,
    error,
    refreshReports,
  };
};
