package com.hospital.service;

import com.hospital.dto.RecetaDTO;
import com.hospital.entity.Medicamento;
import com.hospital.entity.Paciente;
import com.hospital.entity.Receta;
import com.hospital.exception.BusinessException;
import com.hospital.repository.MedicamentoRepository;
import com.hospital.repository.PacienteRepository;
import com.hospital.repository.RecetaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class RecetaService {
    private final RecetaRepository recetaRepository;
    private final PacienteRepository pacienteRepository;
    private final MedicamentoRepository medicamentoRepository;

    public Page<Receta> getRecetas(String estado, Long idPaciente, Pageable pageable) {
        if (estado != null && !estado.trim().isEmpty() && idPaciente != null) {
            return recetaRepository.findByEstadoAndIdPaciente(estado, idPaciente, pageable);
        } else if (estado != null && !estado.trim().isEmpty()) {
            return recetaRepository.findByEstado(estado, pageable);
        } else if (idPaciente != null) {
            return recetaRepository.findByIdPaciente(idPaciente, pageable);
        }
        return recetaRepository.findAll(pageable);
    }

    public Receta getReceta(Long id) {
        return recetaRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Receta no encontrada"));
    }

    @Transactional
    public Receta createReceta(RecetaDTO dto) {
        Paciente paciente = pacienteRepository.findById(dto.getIdPaciente())
                .orElseThrow(() -> new BusinessException("Paciente no encontrado"));
        Medicamento medicamento = medicamentoRepository.findById(dto.getIdMedicamento())
                .orElseThrow(() -> new BusinessException("Medicamento no encontrado"));

        if (medicamento.getStock() < dto.getCantidad()) {
            throw new BusinessException("Stock insuficiente para el medicamento seleccionado");
        }

        Receta receta = Receta.builder()
                .idPaciente(paciente.getIdPaciente())
                .idMedicamento(medicamento.getIdMedicamento())
                .paciente(paciente.getNombre() + " " + paciente.getApellido())
                .medicamento(medicamento.getNombre())
                .dosis(dto.getDosis())
                .cantidad(dto.getCantidad())
                .fechaEmision(LocalDateTime.now())
                .estado("PENDIENTE")
                .build();

        return recetaRepository.save(receta);
    }
}
