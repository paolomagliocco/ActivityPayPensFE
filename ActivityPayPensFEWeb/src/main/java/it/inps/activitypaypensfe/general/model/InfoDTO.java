package it.inps.activitypaypensfe.general.model;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class InfoDTO {

    private String creatoDa;
    protected LocalDateTime dataCreazione;
    private String modificatoDa;
    protected LocalDateTime dataUltimaModifica;

}
