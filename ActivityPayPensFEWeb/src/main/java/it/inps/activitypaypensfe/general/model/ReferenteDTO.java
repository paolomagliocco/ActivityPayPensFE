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
public class ReferenteDTO {

    private Long id;
    private Long gruppoId;
    private String matricolaAnagrafica;
    private String nome;
    private String cognome;
    private String indirizzoEmail;
    private String telefono;
    private String area;
    private LocalDateTime dataInserimento;
    private LocalDateTime dataChiusura;
    private String codiceFiscale;
    private String regione;
    private LocalDateTime dataNascita;
    private int paginaCorrente;
    private int numeroElementiPerPagina;

}
