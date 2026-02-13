package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface TipoStatoAttivitaLogic {

    Map<String, Object> findAll(HttpServletRequest request) throws ActivityPayPensFEException;

}
