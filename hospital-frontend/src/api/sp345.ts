// src/api/sp345.ts
import axiosClient from './axiosClient';
import { ApiResponse, Sp345Result } from '../types';

export const ejecutarSp345 = async (): Promise<Sp345Result> => {
  const { data } = await axiosClient.post<ApiResponse<Sp345Result>>('/sp345/ejecutar');
  return data.data!;
};
