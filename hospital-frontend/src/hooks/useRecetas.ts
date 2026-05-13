// src/hooks/useRecetas.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getRecetas, createReceta } from '../api/recetas';

export const useRecetas = (page: number, estado?: string, pacienteId?: number) => {
  return useQuery({
    queryKey: ['recetas', page, estado, pacienteId],
    queryFn: () => getRecetas(page, estado, pacienteId),
  });
};

export const useRecetaMutations = () => {
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: createReceta,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recetas'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    }
  });

  return { create };
};
