package com.hospital.repository;

import com.hospital.entity.Receta;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecetaRepository extends JpaRepository<Receta, Long> {
    Page<Receta> findByEstado(String estado, Pageable pageable);
    Page<Receta> findByIdPaciente(Long idPaciente, Pageable pageable);
    Page<Receta> findByEstadoAndIdPaciente(String estado, Long idPaciente, Pageable pageable);
    long countByEstado(String estado);
    
    // Para dashboard
    List<Receta> findTop10ByOrderByFechaEmisionDesc();

    @Query(value = "SELECT COUNT(*) FROM RECETA WHERE ESTADO = 'PROCESADA' AND TRUNC(FECHA_EMISION) = TRUNC(SYSDATE)", nativeQuery = true)
    long countProcesadasHoy();
}
