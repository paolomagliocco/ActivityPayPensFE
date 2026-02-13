package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.LogStatoAttivitaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

public interface LogStatoAttivitaService {
    List<LogStatoAttivitaDTO> getLogsByAttivita(HttpServletRequest request, Long idAttivita, UtenteInSessioneDTO utenteInSessioneDTO) throws ActivityPayPensFEException;

}
