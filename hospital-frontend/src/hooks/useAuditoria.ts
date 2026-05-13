// src/hooks/useAuditoria.ts
import { useQuery } from '@tanstack/react-query';
import { getAuditoria } from '../api/auditoria';

export const useAuditoria = (page: number, idMedicamento?: number, tipo?: string) => {
  return useQuery({
    queryKey: ['auditoria', page, idMedicamento, tipo],
    queryFn: () => getAuditoria(page, idMedicamento, tipo),
  });
};
