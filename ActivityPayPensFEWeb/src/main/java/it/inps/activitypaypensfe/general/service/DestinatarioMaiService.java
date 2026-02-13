package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DestinatarioMailDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface DestinatarioMaiService {

    Map<String, Object> ricercaDestinatari(HttpServletRequest request, DestinatarioMailDTO destinatarioMailDTO) throws ActivityPayPensFEException;

    Map<String, Object> salvaDestinatarioMail(HttpServletRequest request, DestinatarioMailDTO destinatarioMailDTO) throws ActivityPayPensFEException;

    Map<String, Object> eliminaDestinatarioMailById(HttpServletRequest request, Long id) throws ActivityPayPensFEException;

}
