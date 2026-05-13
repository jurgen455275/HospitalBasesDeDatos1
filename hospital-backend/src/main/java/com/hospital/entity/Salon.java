package com.hospital.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "SALON")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Salon {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_SALON")
    private Long idSalon;

    @Column(name = "ID_HOSPITAL")
    private Long idHospital;

    @Column(name = "CODIGO_SALON")
    private String codigoSalon;
}
