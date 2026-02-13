package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.EmailSearchCriteriaDTO;
import it.inps.activitypaypensfe.general.model.EmailTracciamentoDTO;
import it.inps.activitypaypensfe.general.model.PaginatedResponse;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface AmministratoreService {

    Map<String, Object> gestioneMail(HttpServletRequest request) throws ActivityPayPensFEException;

    PaginatedResponse<EmailTracciamentoDTO> gestioneStoricoEmailPaginated(HttpServletRequest request, EmailSearchCriteriaDTO searchCriteria) throws ActivityPayPensFEException;
}
