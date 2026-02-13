package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DestinatarioMailDTO extends InfoDTO {

    private Long id;
    private String alias;
    private String nominativo;
    private String indirizzoMail;

    private String codiceFiscaleUtenteLoggato;

    //paginazione
    private int paginaCorrente;
    private int numeroElementiPerPagina;

}
