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
public class FileDTO {
    private Long id;
    private String nomeFile;
    private Long dimensione;
    private String estensione;
    private byte[] contenuto;
    private String nomeUtente;
    private LocalDateTime dataUpload;
    private LocalDateTime dataCreazione;
    private LocalDateTime dataModifica;
    private String creatoDa;
    private String modificatoDa;
    private Long ganttId;

}
