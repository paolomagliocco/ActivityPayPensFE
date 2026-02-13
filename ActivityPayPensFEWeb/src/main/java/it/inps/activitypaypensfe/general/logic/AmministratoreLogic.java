package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.EmailSearchCriteriaDTO;
import it.inps.activitypaypensfe.general.model.EmailTracciamentoDTO;
import it.inps.activitypaypensfe.general.model.PaginatedResponse;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

public interface AmministratoreLogic {

    ModelAndView gestioneMail(HttpServletRequest request) throws ActivityPayPensFEException;

    ModelAndView gestioneDestinatari(HttpServletRequest request) throws ActivityPayPensFEException;

    ModelAndView gestioneGanttMultipli(HttpServletRequest request) throws ActivityPayPensFEException;

    ModelAndView gestioneAnagraficaGruppi(HttpServletRequest request);

    PaginatedResponse<EmailTracciamentoDTO> ricercaStoricoEmailPaginated(HttpServletRequest request, EmailSearchCriteriaDTO searchCriteria) throws ActivityPayPensFEException;

}
