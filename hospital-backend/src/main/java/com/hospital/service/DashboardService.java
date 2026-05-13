package com.hospital.service;

import com.hospital.dto.DashboardStatsDTO;
import com.hospital.repository.AlertaRepository;
import com.hospital.repository.MedicamentoRepository;
import com.hospital.repository.RecetaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {
    private final RecetaRepository recetaRepository;
    private final AlertaRepository alertaRepository;
    private final MedicamentoRepository medicamentoRepository;

    public DashboardStatsDTO getStats() {
        long pendientes = recetaRepository.countByEstado("PENDIENTE");
        long procesadasHoy = recetaRepository.countProcesadasHoy();
        
        long agotados = medicamentoRepository.findAll().stream().filter(m -> m.getStock() != null && m.getStock() == 0).count();
        long criticos = medicamentoRepository.findAll().stream().filter(m -> m.getStock() != null && m.getStock() > 0 && m.getStock() <= 10).count();

        return DashboardStatsDTO.builder()
                .recetasPendientes(pendientes)
                .procesadasHoy(procesadasHoy)
                .medicamentosAgotados(agotados)
                .stockCritico(criticos)
                .ultimasRecetas(recetaRepository.findTop10ByOrderByFechaEmisionDesc())
                .ultimasAlertas(alertaRepository.findTop5ByOrderByFechaAlertaDesc())
                .build();
    }
}
