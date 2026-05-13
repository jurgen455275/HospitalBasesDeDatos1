package com.hospital.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicamentoDTO {
    private Long idMedicamento;
    private String nombre;
    private String descripcion;
    private Integer stock;
    private Integer umbralMinimo;
}
