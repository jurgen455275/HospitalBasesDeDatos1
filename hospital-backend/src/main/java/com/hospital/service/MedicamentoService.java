package com.hospital.service;

import com.hospital.entity.Medicamento;
import com.hospital.exception.BusinessException;
import com.hospital.repository.MedicamentoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class MedicamentoService {
    private final MedicamentoRepository medicamentoRepository;

    public Page<Medicamento> getMedicamentos(String search, Pageable pageable) {
        if (search != null && !search.trim().isEmpty()) {
            return medicamentoRepository.findByNombreContainingIgnoreCase(search, pageable);
        }
        return medicamentoRepository.findAll(pageable);
    }

    public Medicamento getMedicamento(Long id) {
        return medicamentoRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Medicamento no encontrado"));
    }

    @Transactional
    public Medicamento createMedicamento(Medicamento medicamento) {
        return medicamentoRepository.save(medicamento);
    }

    @Transactional
    public Medicamento updateMedicamento(Long id, Medicamento data) {
        Medicamento med = getMedicamento(id);
        med.setNombre(data.getNombre());
        med.setDescripcion(data.getDescripcion());
        med.setStock(data.getStock());
        return medicamentoRepository.save(med);
    }

    @Transactional
    public void deleteMedicamento(Long id) {
        if (!medicamentoRepository.existsById(id)) {
            throw new BusinessException("Medicamento no encontrado");
        }
        medicamentoRepository.deleteById(id);
    }

    @Transactional
    public void recargarStock(Long id, Integer cantidad) {
        if (cantidad == null || cantidad <= 0) {
            throw new BusinessException("La cantidad debe ser mayor a cero");
        }
        if (!medicamentoRepository.existsById(id)) {
            throw new BusinessException("Medicamento no encontrado");
        }
        medicamentoRepository.recargarStock(id, cantidad);
    }
}
