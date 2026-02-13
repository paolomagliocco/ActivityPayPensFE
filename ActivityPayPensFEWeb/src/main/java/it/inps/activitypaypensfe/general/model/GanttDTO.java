package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GanttDTO {

    private Long id;
    private String nome;
    private LocalDateTime dataInizio;
    private LocalDateTime dataFine;
    private LocalDateTime dataPubblicazione;
    private LocalDateTime dataTest;
    private LocalDateTime dataProduzione;
    private StatoGanttDTO stato;
    private PrioritaDTO priorita;
    private DirezioneDTO direzione;
    private List<ReferenteDTO> referentiList;
    private List<ApplicazioneDTO> applicazioniList;
    private String utente;
    private Boolean visibile;


    private int paginaCorrente;
    private int numeroElementiPerPagina;

}
