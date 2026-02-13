package it.inps.activitypaypensfe.general.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaRicercaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class DettaglioAttivitaServiceImpl implements DettaglioAttivitaService {

    @Autowired
    RestTemplate restTemplate;
    

    @Override
    public Map<String, Object> ricercaAttivita(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivita";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {});
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaInScadenza(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaInScadenza";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {});
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> numeroAttivitaPerGiorno(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/numeroAttivitaPerGiorno";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);
            

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaPerAnnoMese(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaPerAnnoMese";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);
            

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaListPerDataFineDaA(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaListPerDataFineDaA";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);
            

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaByDataInizioMinoreDataFineMaggiore(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByDataInizioMinoreDataFineMaggiore";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);
            

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }


    @Override
    public Map<String, Object> salvaAttivita(HttpServletRequest request, DettaglioAttivitaDTO dettaglioAttivitaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/salvaAttivita";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);
            

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaDTO> entity = new HttpEntity<>(dettaglioAttivitaDTO, Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(),true, utenteInSessioneDTO));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> eliminaAttivita(HttpServletRequest request, Long id) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/eliminaAttivita";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);
            

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<Long> entity = new HttpEntity<>(id, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> copiaAttivitaMese(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/copiaAttivitaMese";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(),true, utenteInSessioneDTO));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> estraiAttivita(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/estraiAttivita";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);
            

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {
            });
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaSuGantt(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaSuGantt ";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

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
    public Map<String, Object> ricercaAttivitaOrdinateSuGantt(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {

        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaOrdinateSuGantt";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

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
    public Map<String, Object> ricercaAttivitaByDataInizio(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByDataInizio";

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<DettaglioAttivitaRicercaDTO> entity = new HttpEntity<>(dettaglioAttivitaRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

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
    public Map<String, Object> aggiornaListaAttivitaParallele(HttpServletRequest request, List<DettaglioAttivitaDTO> attivitaList) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/aggiornaListaAttivitaParallele";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);


            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<List<DettaglioAttivitaDTO>> entity = new HttpEntity<>(attivitaList,
                    Utility.creaHeadersWithUtenteInSessione(utenteInSessioneDTO.getCodiceFiscale(), true, utenteInSessioneDTO));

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
    public Map<String, Object> ricercaAttivitaByIdGantt(HttpServletRequest request, String idGantt) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByIdGantt";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<String> entity = new HttpEntity<>(idGantt, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {});
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaByNomeAttivita(HttpServletRequest request, String nomeAttivita) throws ActivityPayPensFEException {
        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dettaglioAttivita/ricercaAttivitaByNomeAttivita";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<String> entity = new HttpEntity<>(nomeAttivita, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if(json == null) return null;
            ObjectMapper objectMapper = new ObjectMapper();
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_FINE);
            return objectMapper.readValue(json, new TypeReference<Map>() {});
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName(), e);
            throw new ActivityPayPensFEException(e.getMessage());
        }
    }

}
