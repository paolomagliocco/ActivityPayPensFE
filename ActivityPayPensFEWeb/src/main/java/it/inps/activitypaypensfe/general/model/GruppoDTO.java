package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GruppoDTO {

    private Long id;
    private String nome;
    private String mail;
    private Boolean visualizzabile;
    private Boolean modificabile;
    private int paginaCorrente;
    private int numeroElementiPerPagina;

}
