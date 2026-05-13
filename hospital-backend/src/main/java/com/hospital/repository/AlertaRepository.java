package com.hospital.repository;

import com.hospital.entity.Alerta;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlertaRepository extends JpaRepository<Alerta, Long> {
    Page<Alerta> findByTipoAlerta(String tipoAlerta, Pageable pageable);
    
    // Para dashboard
    List<Alerta> findTop5ByOrderByFechaAlertaDesc();

    @Modifying
    @Query(value = "DELETE FROM TABLA_ALERTAS WHERE FECHA_ALERTA < SYSDATE - 30", nativeQuery = true)
    void deleteAntiguas();
}
