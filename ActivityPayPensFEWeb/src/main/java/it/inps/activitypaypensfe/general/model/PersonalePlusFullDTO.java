package it.inps.activitypaypensfe.general.model;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class PersonalePlusFullDTO {

    private String matrAnag;
    private String cognome;
    private String nome;
    private String codiceSap;
    private String sedeAttuale;
    private LocalDateTime dataCess;
    private String codFis;
    private LocalDateTime dataPass;
    private String regAttuale;
    private String regione;
    private String telUfficio;
    private String email;
    private LocalDateTime dataNasc;
    private String codAtt;
    private String desQualb;
    private String codiceQual;
    private LocalDateTime decQual;
    private String profilo;
    private LocalDateTime decProf;
    private String descProgb;
    private LocalDateTime dataSs;
    private String sap;
    private String codDecreto;
    private String descrDecreto;
    private String codAnnot;
    private String descrAnnotb;
    private String profilo4;
    private String descProgb4;
}
