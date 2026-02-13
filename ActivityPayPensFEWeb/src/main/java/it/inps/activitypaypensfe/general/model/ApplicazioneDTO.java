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
public class ApplicazioneDTO {

    private Long id;
    private String nomeApplicazione;
    private String descrizioneApplicazione;
    private String codiceCatalogoEsteso;
    private String codiceMacroArea;
    private String nomeMacroArea;
    private String codiceAreaFunzionale;
    private String nomeAreaFunzionale;
    private String codiceAreaApplicativa;
    private String nomeAreaApplicativa;
    private LocalDateTime dataInserimento;

}
