package com.hospital.controller;

import com.hospital.dto.ApiResponse;
import com.hospital.entity.Alerta;
import com.hospital.service.AlertaService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/alertas")
@RequiredArgsConstructor
public class AlertaController {
    private final AlertaService alertaService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<Alerta>>> getAlertas(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String tipo) {
        return ResponseEntity.ok(ApiResponse.<Page<Alerta>>builder()
                .success(true)
                .data(alertaService.getAlertas(tipo, PageRequest.of(page, size)))
                .build());
    }

    @DeleteMapping("/limpiar")
    public ResponseEntity<ApiResponse<Void>> limpiarAntiguas() {
        alertaService.limpiarAntiguas();
        return ResponseEntity.ok(ApiResponse.<Void>builder()
                .success(true)
                .message("Alertas antiguas eliminadas correctamente")
                .build());
    }
}
