// src/api/alertas.ts
import axiosClient from './axiosClient';
import { ApiResponse, Page, Alerta } from '../types';

export const getAlertas = async (page: number, tipo?: string): Promise<Page<Alerta>> => {
  const { data } = await axiosClient.get<ApiResponse<Page<Alerta>>>('/alertas', {
    params: { page, tipo }
  });
  return data.data!;
};

export const limpiarAlertas = async (): Promise<void> => {
  await axiosClient.delete('/alertas/limpiar');
};
