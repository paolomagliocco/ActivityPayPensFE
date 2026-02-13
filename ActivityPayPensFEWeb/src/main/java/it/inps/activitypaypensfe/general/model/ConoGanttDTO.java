package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ConoGanttDTO {

    private Long id;
    private Long ganttId;
    private Long gruppoId;
    private Boolean visibile;
    private Boolean modificabile;
    private LocalDateTime dataInserimento;
    private LocalDateTime dataCreazione;
    private LocalDateTime dataModifica;
    private String creatoDa;
    private String modificatoDa;
}
