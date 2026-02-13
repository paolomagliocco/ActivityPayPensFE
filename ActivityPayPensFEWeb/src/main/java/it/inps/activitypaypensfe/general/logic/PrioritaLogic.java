package it.inps.activitypaypensfe.general.logic;


import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface PrioritaLogic {

    Map<String, Object> estraiTutteLePriorita(HttpServletRequest request, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

}
