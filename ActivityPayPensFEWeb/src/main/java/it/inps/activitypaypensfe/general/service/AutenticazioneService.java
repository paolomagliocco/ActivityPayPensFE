package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface AutenticazioneService {

    Map<String, Object> autenticazione(HttpServletRequest request, UtenteInSessioneDTO utenteInSessioneDTO) throws ActivityPayPensFEException;

}
