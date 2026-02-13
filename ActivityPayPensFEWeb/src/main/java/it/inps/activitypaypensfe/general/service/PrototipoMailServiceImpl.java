package it.inps.activitypaypensfe.general.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.InvioMailDTO;
import it.inps.activitypaypensfe.general.model.PrototipoMailDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class PrototipoMailServiceImpl implements PrototipoMailService {

    @Autowired
    RestTemplate restTemplate;
    
    @Override
    public Map<String, Object> ricercaMail(HttpServletRequest request, PrototipoMailDTO prototipoMailDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/ricercaMail";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);
            
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<PrototipoMailDTO> entity = new HttpEntity<>(prototipoMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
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
    public Map<String, Object> eliminaPrototipoMailById(HttpServletRequest request, Long id) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/eliminaPrototipoMailById";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<Long> entity = new HttpEntity<>(id, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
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
    public Map<String, Object> salvaPrototipoMail(HttpServletRequest request, PrototipoMailDTO prototipoMailDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/salvaPrototipoMail";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<PrototipoMailDTO> entity = new HttpEntity<>(prototipoMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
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
    public Map<String, Object> inviaMail(HttpServletRequest request, InvioMailDTO invioMailDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "prototipoMail/inviaMail";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<InvioMailDTO> entity = new HttpEntity<>(invioMailDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() { });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

}
