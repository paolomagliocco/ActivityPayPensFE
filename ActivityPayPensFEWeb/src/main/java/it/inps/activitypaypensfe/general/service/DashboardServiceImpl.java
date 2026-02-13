package it.inps.activitypaypensfe.general.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.RicercaAttivitaSupervisorDTO;
import it.inps.activitypaypensfe.general.model.RicercaGanttPerUtenteDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.model.UtenteRegistratoDTO;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    RestTemplate restTemplate;

    @Override
    public Map<String, Object> cercaTutteAttivitaLegateAlTipoUtente(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException{
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dashboard/cercaTutteAttivitaLegateAlTipoUtente";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<UtenteRegistratoDTO> entity = new HttpEntity<>(utenteRegistratoDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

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
    public Map<String, Object> cercaGanttPerTipoUtenteByIdGantt(HttpServletRequest request, List<Long> idGanttList, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException{
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dashboard/cercaGanttPerTipoUtenteByIdGantt";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            RicercaGanttPerUtenteDTO ricercaGanttPerUtenteDTO = new RicercaGanttPerUtenteDTO();
            ricercaGanttPerUtenteDTO.setUtenteRegistratoDTO(utenteRegistratoDTO);
            ricercaGanttPerUtenteDTO.setIdGanttList(idGanttList);
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<RicercaGanttPerUtenteDTO> entity = new HttpEntity<>(ricercaGanttPerUtenteDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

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
    public Map<String, Object> cercaTuttiGruppiLegatiAlTipoUtente(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "dashboard/cercaTuttiGruppiLegatiAlTipoUtente";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<UtenteRegistratoDTO> entity = new HttpEntity<>(utenteRegistratoDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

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

}
