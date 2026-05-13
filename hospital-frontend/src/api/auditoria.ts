// src/api/auditoria.ts
import axiosClient from './axiosClient';
import { ApiResponse, Page, StockAuditoria } from '../types';

export const getAuditoria = async (page: number, idMedicamento?: number, tipo?: string): Promise<Page<StockAuditoria>> => {
  const { data } = await axiosClient.get<ApiResponse<Page<StockAuditoria>>>('/auditoria', {
    params: { page, idMedicamento, tipo }
  });
  return data.data!;
};
