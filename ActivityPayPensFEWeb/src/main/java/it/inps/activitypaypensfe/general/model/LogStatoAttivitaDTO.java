package it.inps.activitypaypensfe.general.model;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class LogStatoAttivitaDTO {

    private Long id;
    private LocalDateTime timestamp;
    private String utente;
    private String statoPrecedente;
    private String statoAttuale;
    private String titoloPrecedente;
    private String titoloAttuale;
    private LocalDateTime dataInizioPrecedente;
    private LocalDateTime dataInizioAttuale;
    private LocalDateTime dataFinePrecedente;
    private LocalDateTime dataFineAttuale;
    private String descrizionePrecedente;
    private String descrizioneAttuale;
    private Long idAttivita;
}
