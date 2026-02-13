package it.inps.activitypaypensfe.general.logic;


import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface ApplicazioneLogic {

    Map<String, Object> ricercaApplicazionePerNome(HttpServletRequest request, String nomeApplicazione) throws ActivityPayPensFEException;

}
