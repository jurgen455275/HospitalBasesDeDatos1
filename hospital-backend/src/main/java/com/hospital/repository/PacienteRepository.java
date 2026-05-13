package com.hospital.repository;

import com.hospital.entity.Paciente;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PacienteRepository extends JpaRepository<Paciente, Long> {
    Page<Paciente> findByNombreContainingIgnoreCaseOrApellidoContainingIgnoreCaseOrCedulaContainingIgnoreCase(
            String nombre, String apellido, String cedula, Pageable pageable);
}
