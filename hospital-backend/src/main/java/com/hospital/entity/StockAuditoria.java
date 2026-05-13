package com.hospital.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "STOCK_AUDITORIA")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StockAuditoria {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_AUDITORIA")
    private Long idAuditoria;

    @Column(name = "ID_MEDICAMENTO")
    private Long idMedicamento;

    @Column(name = "NOMBRE_MED")
    private String nombreMed;

    @Column(name = "STOCK_ANTERIOR")
    private Integer stockAnterior;

    @Column(name = "STOCK_NUEVO")
    private Integer stockNuevo;

    @Column(name = "DIFERENCIA")
    private Integer diferencia;

    @Column(name = "TIPO_MOVIMIENTO")
    private String tipoMovimiento;

    @Column(name = "FECHA_MOVIMIENTO")
    private LocalDateTime fechaMovimiento;

    @Column(name = "USUARIO_BD")
    private String usuarioBd;
}
