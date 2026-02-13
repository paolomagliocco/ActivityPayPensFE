package it.inps.activitypaypensfe.general.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DirezioneDTO;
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
import java.util.Map;

@Slf4j
@Service
public class UtenteRegistratoServiceImpl implements UtenteRegistratoService {

    @Autowired
    RestTemplate restTemplate;

    @Override
    public UtenteRegistratoDTO cercaUtenteRegistratoByMatricola(HttpServletRequest request, String matricolaUtente) throws ActivityPayPensFEException {

        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl()
                    + "utenteRegistrato/cercaUtenteRegistratoByMatricola";

            log.debug(Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            HttpEntity<String> entity = new HttpEntity<>(matricolaUtente, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));

            String json = restTemplate.postForObject(url, entity, String.class);
            if (json == null) {
                return null;
            }

            UtenteRegistratoDTO utenteRegistratoEstrattoDTO = convertiJsonInUtenteRegistratoDTO(json);
            return utenteRegistratoEstrattoDTO;
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - errore", e);
            return null;
        }
    }

    @Override
    public UtenteRegistratoDTO inserisciNuovoUtenteRegistrato(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl()
                    + "utenteRegistrato/inserisciNuovoUtenteRegistrato";
            log.debug(Constants.LOG_LABEL_URL + url);
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<UtenteRegistratoDTO> entity = new HttpEntity<>(utenteRegistratoDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(), true));
            String json = restTemplate.postForObject(url, entity, String.class);
            if (json == null) {
                return null;
            }
            UtenteRegistratoDTO utenteRegistratoInseritoDTO = convertiJsonInUtenteRegistratoDTO(json);
            return utenteRegistratoInseritoDTO;
        } catch (Exception e) {
            log.error(this.getClass().getSimpleName() + " - errore", e);
            return null;
        }

    }

    private UtenteRegistratoDTO convertiJsonInUtenteRegistratoDTO(String json) throws Exception {
        ObjectMapper objectMapper = new ObjectMapper();

        // 1️⃣ parse del JSON wrapper
        Map<String, Object> responseMap = objectMapper.readValue(json, new TypeReference<Map<String, Object>>() {
        });

        // 2️⃣ estraggo utenteRegistrato
        Object utenteRegistratoObj = responseMap.get("utenteRegistrato");

        // 3️⃣ se null → ritorno null
        if (utenteRegistratoObj == null) {
            return null;
        }

        // 4️⃣ conversione in DTO
        UtenteRegistratoDTO utenteRegistratoInseritoDTO =
                objectMapper.convertValue(utenteRegistratoObj, UtenteRegistratoDTO.class);

        log.debug("Fine metodo : " + this.getClass().getSimpleName());
        return utenteRegistratoInseritoDTO;
    }

}

