package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AllegatoDTO {

    private byte[] byteArray;
    private String nomeFile; //contiene solo il nome senza estensione
    private String estensione;
    private String fileName; //contiene sia nome che estenzione
    private String contentType;
    private Long dimensioneFile;

}
