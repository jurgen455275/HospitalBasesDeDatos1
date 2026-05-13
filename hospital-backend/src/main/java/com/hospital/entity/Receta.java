package com.hospital.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "RECETA")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Receta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_RECETA")
    private Long idReceta;

    @Column(name = "ID_PACIENTE")
    private Long idPaciente;

    @Column(name = "ID_MEDICAMENTO")
    private Long idMedicamento;

    @Column(name = "PACIENTE")
    private String paciente;

    @Column(name = "MEDICAMENTO")
    private String medicamento;

    @Column(name = "DOSIS")
    private String dosis;

    @Column(name = "CANTIDAD")
    private Integer cantidad;

    @Column(name = "FECHA_EMISION")
    private LocalDateTime fechaEmision;

    @Column(name = "ESTADO")
    private String estado;
}
