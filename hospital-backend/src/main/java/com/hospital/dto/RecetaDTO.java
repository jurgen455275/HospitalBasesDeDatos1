package com.hospital.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RecetaDTO {
    private Long idReceta;
    private Long idPaciente;
    private Long idMedicamento;
    private String paciente;
    private String medicamento;
    private String dosis;
    private Integer cantidad;
    private LocalDateTime fechaEmision;
    private String estado;
    private String mensaje;
}
