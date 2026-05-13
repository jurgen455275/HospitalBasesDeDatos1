// src/api/pacientes.ts
import axiosClient from './axiosClient';
import { ApiResponse, Page, Paciente } from '../types';

export const getPacientes = async (page: number, search?: string): Promise<Page<Paciente>> => {
  const { data } = await axiosClient.get<ApiResponse<Page<Paciente>>>('/pacientes', {
    params: { page, search }
  });
  return data.data!;
};
