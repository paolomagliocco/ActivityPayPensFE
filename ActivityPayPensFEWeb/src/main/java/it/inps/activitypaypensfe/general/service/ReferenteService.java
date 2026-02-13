package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.ReferenteDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface ReferenteService {

    Map<String, Object> ricercaReferenti(HttpServletRequest request, ReferenteDTO referenteDTO) throws ActivityPayPensFEException;
}
