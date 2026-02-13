package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface TipoStatoAttivitaService {

    Map<String, Object> findAll(HttpServletRequest request) throws ActivityPayPensFEException;

}
