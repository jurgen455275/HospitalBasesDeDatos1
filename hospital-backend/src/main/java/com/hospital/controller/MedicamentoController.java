package com.hospital.controller;

import com.hospital.dto.ApiResponse;
import com.hospital.entity.Medicamento;
import com.hospital.service.MedicamentoService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/medicamentos")
@RequiredArgsConstructor
public class MedicamentoController {
    private final MedicamentoService medicamentoService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<Medicamento>>> getMedicamentos(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(ApiResponse.<Page<Medicamento>>builder()
                .success(true)
                .data(medicamentoService.getMedicamentos(search, PageRequest.of(page, size)))
                .build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Medicamento>> getMedicamento(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.<Medicamento>builder()
                .success(true)
                .data(medicamentoService.getMedicamento(id))
                .build());
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Medicamento>> createMedicamento(@RequestBody Medicamento medicamento) {
        return ResponseEntity.ok(ApiResponse.<Medicamento>builder()
                .success(true)
                .data(medicamentoService.createMedicamento(medicamento))
                .build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Medicamento>> updateMedicamento(@PathVariable Long id, @RequestBody Medicamento medicamento) {
        return ResponseEntity.ok(ApiResponse.<Medicamento>builder()
                .success(true)
                .data(medicamentoService.updateMedicamento(id, medicamento))
                .build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMedicamento(@PathVariable Long id) {
        medicamentoService.deleteMedicamento(id);
        return ResponseEntity.ok(ApiResponse.<Void>builder()
                .success(true)
                .build());
    }

    @PatchMapping("/{id}/recargar")
    public ResponseEntity<ApiResponse<Void>> recargarStock(@PathVariable Long id, @RequestParam Integer cantidad) {
        medicamentoService.recargarStock(id, cantidad);
        return ResponseEntity.ok(ApiResponse.<Void>builder()
                .success(true)
                .build());
    }
}
