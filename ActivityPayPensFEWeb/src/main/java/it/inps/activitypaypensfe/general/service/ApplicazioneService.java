package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.ApplicazioneDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface ApplicazioneService {

    Map<String, Object> ricercaApplicazioniPerNome(HttpServletRequest request, String nomeApplicazione) throws ActivityPayPensFEException;
}
