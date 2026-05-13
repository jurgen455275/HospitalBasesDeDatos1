package com.hospital.service;

import com.hospital.dto.RecetaDTO;
import com.hospital.dto.Sp345ResultDTO;
import com.hospital.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import javax.sql.DataSource;
import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class Sp345Service {
    private final DataSource dataSource;

    public Sp345ResultDTO ejecutarSP345() {
        try (Connection conn = dataSource.getConnection();
             CallableStatement cs = conn.prepareCall("{ CALL SP345 }")) {
            cs.execute();

            String query = "SELECT ID_RECETA, PACIENTE, MEDICAMENTO, ESTADO FROM RECETA WHERE TRUNC(FECHA_EMISION) = TRUNC(SYSDATE)";
            
            List<RecetaDTO> detalle = new ArrayList<>();
            int total = 0;
            int procesadas = 0;
            int errores = 0;
            
            try (PreparedStatement ps = conn.prepareStatement(query);
                 ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    total++;
                    String estado = rs.getString("ESTADO");
                    if ("PROCESADA".equals(estado)) procesadas++;
                    if ("ERROR".equals(estado)) errores++;
                    
                    detalle.add(RecetaDTO.builder()
                            .idReceta(rs.getLong("ID_RECETA"))
                            .paciente(rs.getString("PACIENTE"))
                            .medicamento(rs.getString("MEDICAMENTO"))
                            .estado(estado)
                            .build());
                }
            }

            return Sp345ResultDTO.builder()
                    .totalLeidas(total)
                    .procesadas(procesadas)
                    .conError(errores)
                    .detalle(detalle)
                    .build();
        } catch (Exception e) {
            throw new BusinessException("Error al ejecutar SP345: " + e.getMessage());
        }
    }
}
