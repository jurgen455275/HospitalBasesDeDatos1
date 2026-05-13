package com.hospital.controller;

import com.hospital.dto.ApiResponse;
import com.hospital.entity.StockAuditoria;
import com.hospital.service.AuditoriaService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auditoria")
@RequiredArgsConstructor
public class AuditoriaController {
    private final AuditoriaService auditoriaService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<StockAuditoria>>> getAuditoria(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) Long idMedicamento,
            @RequestParam(required = false) String tipo) {
        return ResponseEntity.ok(ApiResponse.<Page<StockAuditoria>>builder()
                .success(true)
                .data(auditoriaService.getAuditoria(idMedicamento, tipo, PageRequest.of(page, size)))
                .build());
    }
}
