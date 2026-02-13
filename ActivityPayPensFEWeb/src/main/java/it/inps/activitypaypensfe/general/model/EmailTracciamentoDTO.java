package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmailTracciamentoDTO {

    private String mittente;
    private String destinatarioMailA;
    private String destinatarioMailCC;
    private String destinatarioMailCCN;
    private String oggetto;
    private String testo;
    private List<AllegatoDTO> allegatoList;
    private LocalDateTime timestampInvio;
    private boolean esitoInvio;
    private String erroreInvio; // Opzionale, per tracciare eventuali errori nell'invio
}
