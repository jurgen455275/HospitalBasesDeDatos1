// src/hooks/useMedicamentos.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMedicamentos, createMedicamento, updateMedicamento, deleteMedicamento, recargarStock } from '../api/medicamentos';

export const useMedicamentos = (page: number, search?: string) => {
  return useQuery({
    queryKey: ['medicamentos', page, search],
    queryFn: () => getMedicamentos(page, search),
  });
};

export const useMedicamentoMutations = () => {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['medicamentos'] });
    queryClient.invalidateQueries({ queryKey: ['dashboard'] });
  };

  const create = useMutation({ mutationFn: createMedicamento, onSuccess: invalidate });
  const update = useMutation({ mutationFn: ({ id, data }: { id: number; data: any }) => updateMedicamento(id, data), onSuccess: invalidate });
  const remove = useMutation({ mutationFn: deleteMedicamento, onSuccess: invalidate });
  const recargar = useMutation({ mutationFn: ({ id, cantidad }: { id: number; cantidad: number }) => recargarStock(id, cantidad), onSuccess: invalidate });

  return { create, update, remove, recargar };
};
