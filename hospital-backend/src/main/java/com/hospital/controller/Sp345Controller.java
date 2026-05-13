package com.hospital.controller;

import com.hospital.dto.ApiResponse;
import com.hospital.dto.Sp345ResultDTO;
import com.hospital.service.Sp345Service;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sp345")
@RequiredArgsConstructor
public class Sp345Controller {
    private final Sp345Service sp345Service;

    @PostMapping("/ejecutar")
    public ResponseEntity<ApiResponse<Sp345ResultDTO>> ejecutarSP345() {
        return ResponseEntity.ok(ApiResponse.<Sp345ResultDTO>builder()
                .success(true)
                .data(sp345Service.ejecutarSP345())
                .message("SP345 ejecutado correctamente")
                .build());
    }
}
