package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface DestinatarioMailLogic {

    Map<String, Object> ricercaDestinatari(HttpServletRequest request, String id, String alias, String nominativo, String indirizzoMail, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> salvaDestinatarioMail(HttpServletRequest request, String idDestinatario, String alias, String nominativo, String indirizzoMail) throws ActivityPayPensFEException;

    Map<String, Object> eliminaDestinatarioMailById(HttpServletRequest request, String id) throws ActivityPayPensFEException;

}
