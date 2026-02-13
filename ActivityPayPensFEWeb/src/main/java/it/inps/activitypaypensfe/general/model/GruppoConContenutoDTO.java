package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GruppoConContenutoDTO {

    GruppoDTO gruppoDTO;
    List<ReferenteDTO> referenteDTOList;
    List<GanttDTO> ganttDTOList;
    List<ComponenteDTO> componenteDTOList;
    List<DettaglioAttivitaDTO> attivitaDTOList;
}
