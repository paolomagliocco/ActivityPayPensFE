package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmailSearchCriteriaDTO {
    private String mittente;
    private String destinatarioMailA;
    private String destinatarioMailCC;
    private String destinatarioMailCCN;
    private String oggetto;
    private String testo;
    @DateTimeFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime dataInizio;

    @DateTimeFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime dataFine;

    private Boolean getEsitoInvio;

    private int page;
    private int size;

}
