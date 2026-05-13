package com.hospital.service;

import com.hospital.entity.Alerta;
import com.hospital.repository.AlertaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AlertaService {
    private final AlertaRepository alertaRepository;

    public Page<Alerta> getAlertas(String tipo, Pageable pageable) {
        if (tipo != null && !tipo.trim().isEmpty()) {
            return alertaRepository.findByTipoAlerta(tipo, pageable);
        }
        return alertaRepository.findAll(pageable);
    }

    @Transactional
    public void limpiarAntiguas() {
        alertaRepository.deleteAntiguas();
    }
}
