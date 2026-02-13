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
public class RicercaAttivitaUserDTO {

    private Long id;
    private String titoloAttivita;
    private String descrizioneAttivita;
    private LocalDateTime dataInizio;
    private LocalDateTime dataFine;
    private UtenteRegistratoDTO utenteRegistratoDTO;
    private int paginaCorrente;
    private int numeroElementiPerPagina;

}
