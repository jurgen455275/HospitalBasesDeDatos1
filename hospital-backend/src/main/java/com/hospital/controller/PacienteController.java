package com.hospital.controller;

import com.hospital.dto.ApiResponse;
import com.hospital.entity.Paciente;
import com.hospital.service.PacienteService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pacientes")
@RequiredArgsConstructor
public class PacienteController {
    private final PacienteService pacieteService;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<Paciente>>> getPacientes(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(ApiResponse.<Page<Paciente>>builder()
                .success(true)
                .data(pacieteService.getPacientes(search, PageRequest.of(page, size)))
                .build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Paciente>> getPaciente(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.<Paciente>builder()
                .success(true)
                .data(pacieteService.getPaciente(id))
                .build());
    }
}
