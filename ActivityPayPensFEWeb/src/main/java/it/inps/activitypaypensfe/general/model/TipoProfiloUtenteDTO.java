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
public class TipoProfiloUtenteDTO {

    private Long id; //contiene solo il nome senza estensione
    private String descrizione;
    private List<String> amlibCodiciRuolo;
    private String note;

}
