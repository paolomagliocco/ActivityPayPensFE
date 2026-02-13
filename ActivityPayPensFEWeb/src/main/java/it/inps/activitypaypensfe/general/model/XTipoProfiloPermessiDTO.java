package it.inps.activitypaypensfe.general.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class XTipoProfiloPermessiDTO extends InfoDTO {

    private Long id;
    private String descrizione;
    private Long ordinamento;

}
