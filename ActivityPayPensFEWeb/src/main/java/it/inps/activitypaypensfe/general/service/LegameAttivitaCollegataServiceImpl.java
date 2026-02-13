package it.inps.activitypaypensfe.general.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.*;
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
public class LegameAttivitaCollegataServiceImpl implements LegameAttivitaCollegataService {

    @Autowired
    RestTemplate restTemplate;


    @Override
    public Map<String, Object> salvaLegamiAttivitaCollegate(HttpServletRequest request, String idAttivita, List<DettaglioAttivitaDTO> attivitaCollegateDTOList) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "legameAttivitaCollegata/salvaLegamiAttivitaCollegate";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            LegameAttivitaDTO legameAttivitaDTO = new LegameAttivitaDTO();
            legameAttivitaDTO.setIdAttivitaOrigine(new Long(idAttivita));
            legameAttivitaDTO.setAttivitaCollegateDTOList(attivitaCollegateDTOList);
            HttpEntity<LegameAttivitaDTO> entity = new HttpEntity<>(legameAttivitaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));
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
    public Map<String, Object> ricercaLegamiAttivitaCollegateByIdAttivita(HttpServletRequest request, Long idAttivita) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "legameAttivitaCollegata/ricercaLegamiAttivitaCollegateByIdAttivita";
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<Long> entity = new HttpEntity<>(idAttivita, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));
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
