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
public class InvioMailDTO {

    private String destinatarioMailA;
    private String destinatarioMailCC;
    private String destinatarioMailCCN;
    private String oggetto;
    private String testo;
    private List<AllegatoDTO> allegatoList;

}
