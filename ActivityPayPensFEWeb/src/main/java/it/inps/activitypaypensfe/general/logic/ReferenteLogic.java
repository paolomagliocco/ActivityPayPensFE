package it.inps.activitypaypensfe.general.logic;


import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface ReferenteLogic {

    Map<String, Object> ricercaReferenti(HttpServletRequest request, String nomeReferente, String cognomeReferente, String emailReferente, String areaReferente, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

}
