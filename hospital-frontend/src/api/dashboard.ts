// src/api/dashboard.ts
import axiosClient from './axiosClient';
import { ApiResponse, DashboardStats } from '../types';

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await axiosClient.get<ApiResponse<DashboardStats>>('/dashboard/stats');
  return data.data!;
};
