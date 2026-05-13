package com.hospital.dto;

import com.hospital.entity.Alerta;
import com.hospital.entity.Receta;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDTO {
    private long recetasPendientes;
    private long medicamentosAgotados;
    private long stockCritico;
    private long procesadasHoy;
    private List<Receta> ultimasRecetas;
    private List<Alerta> ultimasAlertas;
}
