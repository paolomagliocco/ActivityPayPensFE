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
public class StoricoStatoGanttDTO {

    private Long id;
    private Long ganttId;
    private String statoPrecedente;
    private String statoAttuale;
    private String prioritaPrecedente;
    private String prioritaAttuale;
    private String direzionePrecedente;
    private String direzioneAttuale;
    private String nomePrecedente;
    private String nomeAttuale;
    private Boolean visiblePrecedente;
    private Boolean visibleAttuale;
    private String utente;
    private LocalDateTime dataInizioPrecedente;
    private LocalDateTime dataInizioAttuale;
    private LocalDateTime dataFinePrecedente;
    private LocalDateTime dataFineAttuale;
    private LocalDateTime dataPubblicazionePrecedente;
    private LocalDateTime dataPubblicazioneAttuale;;
    private LocalDateTime dataTestPrecedente;
    private LocalDateTime dataTestAttuale;
    private LocalDateTime dataProduzionePrecedente;
    private LocalDateTime dataProduzioneAttuale;
    private LocalDateTime timeStamp;
    private LocalDateTime dataModifica;
}
