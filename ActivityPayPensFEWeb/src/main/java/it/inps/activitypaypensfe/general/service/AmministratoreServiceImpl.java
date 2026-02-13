package it.inps.activitypaypensfe.general.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.EmailSearchCriteriaDTO;
import it.inps.activitypaypensfe.general.model.EmailTracciamentoDTO;
import it.inps.activitypaypensfe.general.model.PaginatedResponse;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class AmministratoreServiceImpl implements AmministratoreService {

    @Autowired
    RestTemplate restTemplate;

    @Override
    public Map<String, Object> gestioneMail(HttpServletRequest request) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "amministratore/gestioneMail";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utente = Utility.getUtenteInSessione(request);
            HttpEntity<String> entity = new HttpEntity<>(null, Utility.creaHeaders(utente.getCodiceFiscale(),true));
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.GET, entity, String.class);
            String json = response.getBody();

            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() { });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public PaginatedResponse<EmailTracciamentoDTO> gestioneStoricoEmailPaginated(HttpServletRequest request, EmailSearchCriteriaDTO searchCriteria) throws ActivityPayPensFEException {
        log.debug(this.getClass().getSimpleName() + " - gestioneStoricoEmailPaginated - INIZIO");
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "trackedEmails/searchTrackedEmailsPaginated" +
                    "?page=" + searchCriteria.getPage() + "&size=" + searchCriteria.getSize();
            log.debug(this.getClass().getSimpleName() + " - gestioneStoricoEmailPaginated - URL: " + url);

            UtenteInSessioneDTO utente = Utility.getUtenteInSessione(request);
            HttpHeaders headers = Utility.creaHeaders(utente.getCodiceFiscale(), true);
            HttpEntity<EmailSearchCriteriaDTO> entity = new HttpEntity<>(searchCriteria, headers);

            ResponseEntity<PaginatedResponse<EmailTracciamentoDTO>> response = restTemplate.exchange(
                    url, HttpMethod.POST, entity, new ParameterizedTypeReference<PaginatedResponse<EmailTracciamentoDTO>>() {});

            log.debug(this.getClass().getSimpleName() + " - gestioneStoricoEmailPaginated - FINE");
            return response.getBody();

        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - gestioneStoricoEmailPaginated", e);
            throw new ActivityPayPensFEException("Errore durante la gestione dello storico delle email: " + e.getMessage(), e);
        }
    }

}
