package com.hospital.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "STOCK_UMBRAL")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StockUmbral {
    @Id
    @Column(name = "ID_MEDICAMENTO")
    private Long idMedicamento;

    @Column(name = "UMBRAL_MINIMO")
    private Integer umbralMinimo;
}
