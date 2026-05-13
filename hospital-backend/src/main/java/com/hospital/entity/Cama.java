package com.hospital.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "CAMA")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Cama {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_CAMA")
    private Long idCama;

    @Column(name = "ID_SALON")
    private Long idSalon;

    @Column(name = "NUMERO_CAMA")
    private String numeroCama;
}
