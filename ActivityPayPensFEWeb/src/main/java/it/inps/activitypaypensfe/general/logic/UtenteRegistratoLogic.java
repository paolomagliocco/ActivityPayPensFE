package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.EmailSearchCriteriaDTO;
import it.inps.activitypaypensfe.general.model.EmailTracciamentoDTO;
import it.inps.activitypaypensfe.general.model.PaginatedResponse;
import it.inps.activitypaypensfe.general.model.UtenteRegistratoDTO;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

public interface UtenteRegistratoLogic {

    UtenteRegistratoDTO cercaUtenteRegistratoByMatricola(HttpServletRequest request, String matricolaUtente) throws ActivityPayPensFEException;

    UtenteRegistratoDTO inserisciNuovoUtenteRegistrato(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException;
}
