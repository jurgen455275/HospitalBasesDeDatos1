package com.hospital.service;

import com.hospital.entity.Paciente;
import com.hospital.exception.BusinessException;
import com.hospital.repository.PacienteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PacienteService {
    private final PacienteRepository pacienteRepository;

    public Page<Paciente> getPacientes(String search, Pageable pageable) {
        if (search != null && !search.trim().isEmpty()) {
            return pacienteRepository.findByNombreContainingIgnoreCaseOrApellidoContainingIgnoreCaseOrCedulaContainingIgnoreCase(search, search, search, pageable);
        }
        return pacienteRepository.findAll(pageable);
    }

    public Paciente getPaciente(Long id) {
        return pacienteRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Paciente no encontrado"));
    }
}
