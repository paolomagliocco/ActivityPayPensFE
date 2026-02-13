package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PrototipoMailDTO extends InfoDTO {

    /* DTO - INIZIO */
    private Long id;
    private String alias;
    private String destinatarioMailA; //elenco destinatari separati da un punto e virgola
    private String destinatarioMailCC; //elenco destinatari separati da un punto e virgola
    private String destinatarioMailCCN; //elenco destinatari separati da un punto e virgola
    private String oggetto;
    private String testo;
    private String note;
    /* DTO - FINE */

    private String codiceFiscaleUtenteLoggato;

    //paginazione
    private int paginaCorrente;
    private int numeroElementiPerPagina;

}
