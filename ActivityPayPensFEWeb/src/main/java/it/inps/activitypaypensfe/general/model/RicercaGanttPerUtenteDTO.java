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
public class RicercaGanttPerUtenteDTO {

    private List<Long> idGanttList;
    private UtenteRegistratoDTO utenteRegistratoDTO;

}
