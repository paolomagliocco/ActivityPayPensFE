package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UtenteInSessioneDTO {

    private String matricola;
    private String nome;
    private String cognome;
    private String nominativo;
    private String accountRete;
    private String codiceFiscale;
    private String codiceSede4;
    private String codiceSedeVega;
    private String email;
    private String profiloVega;
    private String qualificaVega;
    private List<String> ruoli;

    private Long idTipoUtente;
    private Boolean isAmministratore;
    private Boolean modificaPermessiFlag;
    private Boolean letturaPermessiFlag;

}
