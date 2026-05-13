package com.hospital.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Sp345ResultDTO {
    private int totalLeidas;
    private int procesadas;
    private int conError;
    private List<RecetaDTO> detalle;
}
