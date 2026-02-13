package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.InvioMailDTO;
import it.inps.activitypaypensfe.general.model.PrototipoMailDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface PrototipoMailService {

    Map<String, Object> ricercaMail(HttpServletRequest request, PrototipoMailDTO prototipoMailDTO) throws ActivityPayPensFEException;

    Map<String, Object> eliminaPrototipoMailById(HttpServletRequest request, Long id) throws ActivityPayPensFEException;

    Map<String, Object> salvaPrototipoMail(HttpServletRequest request, PrototipoMailDTO prototipoMailDTO) throws ActivityPayPensFEException;

    Map<String, Object> inviaMail(HttpServletRequest request, InvioMailDTO invioMailDTO) throws ActivityPayPensFEException;

}
