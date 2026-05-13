// src/hooks/useAlertas.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAlertas, limpiarAlertas } from '../api/alertas';

export const useAlertas = (page: number, tipo?: string) => {
  return useQuery({
    queryKey: ['alertas', page, tipo],
    queryFn: () => getAlertas(page, tipo),
  });
};

export const useAlertaMutations = () => {
  const queryClient = useQueryClient();

  const limpiar = useMutation({
    mutationFn: limpiarAlertas,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alertas'] });
    }
  });

  return { limpiar };
};
