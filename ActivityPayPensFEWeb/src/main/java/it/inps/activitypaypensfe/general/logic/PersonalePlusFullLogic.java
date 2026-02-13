package it.inps.activitypaypensfe.general.logic;


import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface PersonalePlusFullLogic {

    Map<String, Object> cercaComponentiPerGruppoByNomeCognome(HttpServletRequest request, String nomeComponente, String cogomeComponente) throws ActivityPayPensFEException;

    Map<String, Object> cercaReferentiPerGruppoByNomeCognome(HttpServletRequest request, String nomeReferente, String cognomeReferente) throws ActivityPayPensFEException;
}
