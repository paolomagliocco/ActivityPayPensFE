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
public class GruppoDiLavoroServiceImpl implements GruppoDiLavoroService {

    @Autowired
    RestTemplate restTemplate;

    @Override
    public Map<String, Object> estraiTuttiGruppiDiLavoro(HttpServletRequest request) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "gruppoDiLavoro/estraiTuttiGruppiDiLavoro";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<String> entity = new HttpEntity<>("{}", Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map>() {});
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> cercaGruppiByGanttId(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "gruppoDiLavoro/cercaGruppiByGanttId";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            HttpEntity<Long> entity = new HttpEntity<>(idGantt, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map>() {});
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> estraiGruppiConFiltro(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "gruppoDiLavoro/estraiGruppiConFiltro";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<GruppoConContenutoDTO> entity = new HttpEntity<>(gruppoConContenutoDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if (json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> salvaGruppoInCreazione(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String urlSalvaGruppoInCreazione = Utility.getMicroservizioMsOrchestratoreUrl() + "gruppoDiLavoro/salvaGruppoInCreazione";
            Map<String, Object> mapGruppoSalvato = chiamaOrchestratorePerSalvaGruppoCommon(urlSalvaGruppoInCreazione,request,gruppoConContenutoDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return mapGruppoSalvato;
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }


    public Map<String, Object> chiamaOrchestratorePerSalvaGruppoCommon(String urlOrchestratore, HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<GruppoConContenutoDTO> entity = new HttpEntity<>(gruppoConContenutoDTO, Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(),true, utenteInSessioneDTO));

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
    public Map<String, Object> estraiGruppoDaModificareById(HttpServletRequest request, Long idGruppo) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "gruppoDiLavoro/estraiGruppoDaModificareById";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<Long> entity = new HttpEntity<>(idGruppo, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));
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
    public Map<String, Object> salvaGruppoInModifica(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String urlSalvaGruppoInCreazione = Utility.getMicroservizioMsOrchestratoreUrl() + "gruppoDiLavoro/salvaGruppoInModifica";
            Map<String, Object> mapGruppoSalvato = chiamaOrchestratorePerSalvaGruppoCommon(urlSalvaGruppoInCreazione,request,gruppoConContenutoDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return mapGruppoSalvato;
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> eliminaInteroGruppo(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "gruppoDiLavoro/eliminaInteroGruppo";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<GruppoConContenutoDTO> entity = new HttpEntity<>(gruppoConContenutoDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));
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

