package com.hospital.controller;

import com.hospital.dto.ApiResponse;
import com.hospital.dto.RecetaDTO;
import com.hospital.entity.Receta;
import com.hospital.service.RecetaService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recetas")
@RequiredArgsConstructor
public class RecetaController {
    private final RecetaService recetaService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<Receta>>> getRecetas(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String estado,
            @RequestParam(required = false) Long pacienteId) {
        return ResponseEntity.ok(ApiResponse.<Page<Receta>>builder()
                .success(true)
                .data(recetaService.getRecetas(estado, pacienteId, PageRequest.of(page, size)))
                .build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Receta>> getReceta(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.<Receta>builder()
                .success(true)
                .data(recetaService.getReceta(id))
                .build());
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Receta>> createReceta(@RequestBody RecetaDTO recetaDTO) {
        return ResponseEntity.ok(ApiResponse.<Receta>builder()
                .success(true)
                .data(recetaService.createReceta(recetaDTO))
                .build());
    }
}
