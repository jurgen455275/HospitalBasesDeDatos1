package com.hospital.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "TABLA_ALERTAS")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Alerta {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_ALERTA")
    private Long idAlerta;

    @Column(name = "TIPO_ALERTA")
    private String tipoAlerta;

    @Column(name = "DESCRIPCION")
    private String descripcion;

    @Column(name = "FECHA_ALERTA")
    private LocalDateTime fechaAlerta;

    @Column(name = "ID_RECETA")
    private Long idReceta;
}
