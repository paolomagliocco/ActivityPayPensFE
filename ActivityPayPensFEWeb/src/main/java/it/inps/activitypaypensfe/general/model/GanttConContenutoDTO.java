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
public class GanttConContenutoDTO {

    private GanttDTO ganttDTO;
    private List<FileDTO> fileDTOList;
    private List<ApplicazioneDTO> applicazioniDTOList;
    private List<ReferenteDTO> referentiDTOList;
    private List<GruppoDTO> gruppiDTOList;
    private List<ConoGanttDTO> coniGanttDTOList;
    private List<DettaglioAttivitaDTO> attivitaDTOList;
    private StoricoStatoGanttDTO storicoStatoGanttDTO;

}
