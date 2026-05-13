package com.hospital.repository;

import com.hospital.entity.StockAuditoria;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AuditoriaRepository extends JpaRepository<StockAuditoria, Long> {
    Page<StockAuditoria> findByIdMedicamento(Long idMedicamento, Pageable pageable);
    Page<StockAuditoria> findByTipoMovimiento(String tipoMovimiento, Pageable pageable);
    Page<StockAuditoria> findByIdMedicamentoAndTipoMovimiento(Long idMedicamento, String tipoMovimiento, Pageable pageable);
}
