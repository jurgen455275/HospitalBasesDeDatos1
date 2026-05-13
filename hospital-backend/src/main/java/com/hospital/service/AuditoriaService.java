package com.hospital.service;

import com.hospital.entity.StockAuditoria;
import com.hospital.repository.AuditoriaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuditoriaService {
    private final AuditoriaRepository auditoriaRepository;

    public Page<StockAuditoria> getAuditoria(Long idMedicamento, String tipo, Pageable pageable) {
        if (idMedicamento != null && tipo != null && !tipo.trim().isEmpty()) {
            return auditoriaRepository.findByIdMedicamentoAndTipoMovimiento(idMedicamento, tipo, pageable);
        } else if (idMedicamento != null) {
            return auditoriaRepository.findByIdMedicamento(idMedicamento, pageable);
        } else if (tipo != null && !tipo.trim().isEmpty()) {
            return auditoriaRepository.findByTipoMovimiento(tipo, pageable);
        }
        return auditoriaRepository.findAll(pageable);
    }
}
