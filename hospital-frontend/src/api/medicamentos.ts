// src/api/medicamentos.ts
import axiosClient from './axiosClient';
import { ApiResponse, Page, Medicamento } from '../types';

export const getMedicamentos = async (page: number, search?: string): Promise<Page<Medicamento>> => {
  const { data } = await axiosClient.get<ApiResponse<Page<Medicamento>>>('/medicamentos', {
    params: { page, search }
  });
  return data.data!;
};

export const getMedicamento = async (id: number): Promise<Medicamento> => {
  const { data } = await axiosClient.get<ApiResponse<Medicamento>>(`/medicamentos/${id}`);
  return data.data!;
};

export const createMedicamento = async (med: Partial<Medicamento>): Promise<Medicamento> => {
  const { data } = await axiosClient.post<ApiResponse<Medicamento>>('/medicamentos', med);
  return data.data!;
};

export const updateMedicamento = async (id: number, med: Partial<Medicamento>): Promise<Medicamento> => {
  const { data } = await axiosClient.put<ApiResponse<Medicamento>>(`/medicamentos/${id}`, med);
  return data.data!;
};

export const deleteMedicamento = async (id: number): Promise<void> => {
  await axiosClient.delete(`/medicamentos/${id}`);
};

export const recargarStock = async (id: number, cantidad: number): Promise<void> => {
  await axiosClient.patch(`/medicamentos/${id}/recargar`, null, { params: { cantidad } });
};
