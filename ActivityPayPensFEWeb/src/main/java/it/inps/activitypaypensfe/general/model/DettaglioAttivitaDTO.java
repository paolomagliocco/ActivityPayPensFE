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
public class DettaglioAttivitaDTO extends InfoDTO {

    private Long id;
    private Long idGantt;
    private String categoria;
    private String titolo;
    private String descrizione;
    private String autore;
    private LocalDateTime dataInizio;
    private LocalDateTime dataFine;
    private Long durata;
    private Long idStatoAttivita;
    private XTipoStatoAttivitaDTO xTipoStatoAttivita;
    private Long idAttivitaPadre;
    private Long idAttivitaPadrePrincipale;
    private Boolean intestazioneFlag;
    private Boolean sottoattivitaFlag;
    private Long ordinamento;
    private LocalDateTime dataModificaStato;
    private List<DettaglioAttivitaDTO> sottoAttivitaList;


    private LocalDateTime dataFineRicercaDa;
    private LocalDateTime dataFineRicercaA;
    private String giorno;
    private String mese;
    private String anno;
    private int paginaCorrente;
    private int numeroElementiPerPagina;

    private String gruppoLavoro;
    private String jobCollegati;

    private Boolean estemporanea;

    private String percentualeAvanzamento;
    private String note;
    private Long idPrototipoMailAssociata;
    private PrototipoMailDTO prototipoMail;
    private Long progressivo;
    private List<GanttDTO> ganttDTOList;
    private String tipoCollegamento;
}