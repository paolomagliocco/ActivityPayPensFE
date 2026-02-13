package it.inps.activitypaypensfe.general.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.*;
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
public class GanttMultipliServiceImpl implements GanttMultipliService {

    @Autowired
    RestTemplate restTemplate;

    @Override
    public Map<String, Object> estraiGanttMultipli(HttpServletRequest request, GanttDTO ganttDTO) throws ActivityPayPensFEException {

        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "ganttMultipli/estraiGanttMultipli";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<GanttDTO> entity = new HttpEntity<>(ganttDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if (json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }


    @Override
    public Map<String, Object> estraiTuttiGliStatiDelGantt(HttpServletRequest request, StatoGanttDTO statoGanttDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "ganttMultipli/estraiTuttiGliStatiDelGantt";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<StatoGanttDTO> entity = new HttpEntity<>(statoGanttDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() { });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> salvaGanttInCreazione(HttpServletRequest request, GanttConContenutoDTO ganttConContenutoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String urlSalvaGanttInCreazione = Utility.getMicroservizioMsOrchestratoreUrl() + "ganttMultipli/salvaGanttInCreazione";
            Map<String, Object> mapGanttSalvato = chiamaOrchestratorePerSalvaGanttCommon(urlSalvaGanttInCreazione,request,ganttConContenutoDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return mapGanttSalvato;
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }


    @Override
    public Map<String, Object> salvaGanttInModifica(HttpServletRequest request, GanttConContenutoDTO ganttConContenutoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String urlSalvaGanttInModifica = Utility.getMicroservizioMsOrchestratoreUrl() + "ganttMultipli/salvaGanttInModifica";
            Map<String, Object> mapGanttSalvato = chiamaOrchestratorePerSalvaGanttCommon(urlSalvaGanttInModifica,request,ganttConContenutoDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
          return mapGanttSalvato;
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }


    public Map<String, Object> chiamaOrchestratorePerSalvaGanttCommon(String urlOrchestratore, HttpServletRequest request, GanttConContenutoDTO ganttConContenutoDTO) throws Exception {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<GanttConContenutoDTO> entity = new HttpEntity<>(ganttConContenutoDTO, Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(),true, utenteInSessioneDTO));

            String json = restTemplate.postForObject(urlOrchestratore, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }


    @Override
    public Map<String, Object> estraiGanttDaModificareById(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "ganttMultipli/estraiGanttDaModificareById";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<Long> entity = new HttpEntity<>(idGantt, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));
            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() { });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> salvaStatoGanttInApprovato(HttpServletRequest request, String idGanttDaApprovare) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "ganttMultipli/salvaStatoGanttInApprovato";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<String> entity = new HttpEntity<>(idGanttDaApprovare, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));
            String json = restTemplate.postForObject(url, entity, String.class);
            if (json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> eliminaInteroGanttById(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "ganttMultipli/eliminaInteroGanttById";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<Long> entity = new HttpEntity<>(idGantt, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));
            String json = restTemplate.postForObject(url, entity, String.class);
            if (json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> cercaGanttCondivisiByNome(HttpServletRequest request, String nomeGantt) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "ganttMultipli/cercaGanttCondivisiByNome";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<String> entity = new HttpEntity<>(nomeGantt, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));
            String json = restTemplate.postForObject(url, entity, String.class);
            if (json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }


    @Override
    public Map<String, Object> estraiTuttiGantt(HttpServletRequest request) throws ActivityPayPensFEException{
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "ganttMultipli/estraiTuttiGantt";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<String> entity = new HttpEntity<>(" ",Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));
            String json = restTemplate.postForObject(url, entity, String.class);
            if (json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map<String, Object>>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }


}
