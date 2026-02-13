package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DirezioneDTO {

    private Long id;
    private String descrizione;
    private int paginaCorrente;
    private int numeroElementiPerPagina;

}
