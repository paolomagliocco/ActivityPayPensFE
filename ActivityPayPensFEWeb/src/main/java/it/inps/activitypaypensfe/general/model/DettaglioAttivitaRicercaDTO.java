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
public class DettaglioAttivitaRicercaDTO {

    private Long id;
    private Long idGantt;
    private String categoria;
    private String titolo;
    private String descrizione;
    private String autore;
    private LocalDateTime dataInizio;
    private LocalDateTime dataFine;
    private LocalDateTime dataFineRicercaDa;
    private LocalDateTime dataFineRicercaA;
    private String giorno;
    private String mese;
    private String anno;
    private String gruppoLavoro;
    private String jobCollegati;
    private String estemporanea;

    private String meseDaCopiare;
    private Long annoDaCopiare;
    private String meseInCuiCopiare;
    private Long annoInCuiCopiare;

    private LocalDateTime dataInizioEstr;
    private LocalDateTime dataFineEstr;

    //idAttivitaPadre = 0, significa che cerco solo i Attivita che al loro interno hanno i sottoAttivita, quindi vado a cercare solo quelli che non sono contenuti in altri Attivita
    private Long idAttivitaPadre;
    private Long idAttivitaPadrePrincipale;

    private String codiceFiscaleUtenteLoggato;

    //intestazione = 1 significa che cerco solo i Attivita con intestazione, intestazione = 0 significa che cerco solo i Attivita
    private Boolean intestazioneFlag;
    private int paginaCorrente;
    private int numeroElementiPerPagina;

   private Integer valoreOrdinamento;
   private String paginaChiamante;

}
