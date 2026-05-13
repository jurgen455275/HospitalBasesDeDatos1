package com.hospital.repository;

import com.hospital.entity.Medicamento;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface MedicamentoRepository extends JpaRepository<Medicamento, Long> {
    Page<Medicamento> findByNombreContainingIgnoreCase(String nombre, Pageable pageable);

    @Modifying
    @Query("UPDATE Medicamento m SET m.stock = m.stock + :cantidad WHERE m.idMedicamento = :idMedicamento")
    void recargarStock(Long idMedicamento, Integer cantidad);
}
