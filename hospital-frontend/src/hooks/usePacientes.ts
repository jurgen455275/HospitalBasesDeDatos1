// src/hooks/usePacientes.ts
import { useQuery } from '@tanstack/react-query';
import { getPacientes } from '../api/pacientes';

export const usePacientes = (page: number, search?: string) => {
  return useQuery({
    queryKey: ['pacientes', page, search],
    queryFn: () => getPacientes(page, search),
  });
};
