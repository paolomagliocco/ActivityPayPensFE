package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.LogStatoAttivitaDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

public interface LogStatoAttivitaLogic {
    List<LogStatoAttivitaDTO> getLogsByAttivita(HttpServletRequest request, Long idAttivita) throws ActivityPayPensFEException;
}
