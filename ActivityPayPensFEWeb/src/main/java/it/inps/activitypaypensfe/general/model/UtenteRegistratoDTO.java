package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UtenteRegistratoDTO {

    private Long id;
    private String nome;
    private String cognome;
    private String nominativo;
    private String codiceFiscale;
    private String matricola;
    private String email;
    private String codiceSede4;
    private String codiceSedeVega;
    private String profiloVega;
    private String qualificaVega;
    private TipoProfiloUtenteDTO tipoProfiloUtenteDTO;
}
