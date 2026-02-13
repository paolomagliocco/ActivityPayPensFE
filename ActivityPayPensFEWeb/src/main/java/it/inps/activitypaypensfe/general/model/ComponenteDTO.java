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
public class ComponenteDTO {

    private Long id;
    private Long gruppoId;
    private String matricolaAnagrafica;
    private String nome;
    private String cognome;
    private String idmRuolo;
    private String indirizzoEmail;
    private String telefono;
    private String codiceFiscale;
    private String regione;
    private LocalDateTime dataNascita;
}
