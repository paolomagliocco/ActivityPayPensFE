package it.inps.activitypaypensfe.general.service;


import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.LogStatoAttivitaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

@Slf4j
@Service
public class LogStatoAttivitaServiceImpl implements LogStatoAttivitaService{


    private final RestTemplate restTemplate;

    @Autowired
    public LogStatoAttivitaServiceImpl(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }


    @Override
    public List<LogStatoAttivitaDTO> getLogsByAttivita(HttpServletRequest request, Long idAttivita, UtenteInSessioneDTO utenteInSessioneDTO) throws ActivityPayPensFEException {
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "/audit/attivita/{idAttivita}/logs";

            HttpHeaders headers = Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true);
            HttpEntity<String> entity = new HttpEntity<>(headers);
            ResponseEntity<List<LogStatoAttivitaDTO>> response = restTemplate.exchange(
                    url,
                    HttpMethod.GET,
                    entity,
                    new ParameterizedTypeReference<List<LogStatoAttivitaDTO>>() {},
                    idAttivita
            );
            return response.getBody();
        } catch (RestClientException e) {
            log.error("Errore durante il recupero dei log per l'attività con ID: {}", idAttivita, e);
            throw new ActivityPayPensFEException("Errore durante il recupero dei log per l'attività con ID: " + idAttivita, e);
        }
    }

}
