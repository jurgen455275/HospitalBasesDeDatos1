// src/hooks/useDashboard.ts
import { useQuery } from '@tanstack/react-query';
import { getDashboardStats } from '../api/dashboard';

export const useDashboard = () => {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: getDashboardStats,
  });
};
