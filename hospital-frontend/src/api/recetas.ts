// src/api/recetas.ts
import axiosClient from './axiosClient';
import { ApiResponse, Page, Receta } from '../types';

export const getRecetas = async (page: number, estado?: string, pacienteId?: number): Promise<Page<Receta>> => {
  const { data } = await axiosClient.get<ApiResponse<Page<Receta>>>('/recetas', {
    params: { page, estado, pacienteId }
  });
  return data.data!;
};

export const createReceta = async (receta: Partial<Receta>): Promise<Receta> => {
  const { data } = await axiosClient.post<ApiResponse<Receta>>('/recetas', receta);
  return data.data!;
};
