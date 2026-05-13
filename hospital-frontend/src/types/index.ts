// src/types/index.ts

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  message: string;
  timestamp: string;
}

export interface Page<T> {
  content: T[];
  pageable: {
    pageNumber: number;
    pageSize: number;
  };
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface Medicamento {
  idMedicamento: number;
  nombre: string;
  descripcion: string;
  stock: number;
}

export interface Receta {
  idReceta: number;
  idPaciente: number;
  idMedicamento: number;
  paciente: string;
  medicamento: string;
  dosis: string;
  cantidad: number;
  fechaEmision: string;
  estado: 'PENDIENTE' | 'PROCESADA' | 'ERROR';
}

export interface Paciente {
  idPaciente: number;
  idCama: number;
  nombre: string;
  apellido: string;
  cedula: string;
}

export interface Alerta {
  idAlerta: number;
  tipoAlerta: 'STOCK_AGOTADO' | 'STOCK_CRITICO' | 'STOCK_INSUFICIENTE' | 'ERROR_SISTEMA';
  descripcion: string;
  fechaAlerta: string;
  idReceta: number;
}

export interface StockAuditoria {
  idAuditoria: number;
  idMedicamento: number;
  nombreMed: string;
  stockAnterior: number;
  stockNuevo: number;
  diferencia: number;
  tipoMovimiento: string;
  fechaMovimiento: string;
  usuarioBd: string;
}

export interface DashboardStats {
  recetasPendientes: number;
  medicamentosAgotados: number;
  stockCritico: number;
  procesadasHoy: number;
  ultimasRecetas: Receta[];
  ultimasAlertas: Alerta[];
}

export interface Sp345Result {
  totalLeidas: number;
  procesadas: number;
  conError: number;
  detalle: Receta[];
}
