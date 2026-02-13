package it.inps.activitypaypensfe.general.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.model.XTipoProfiloRicercaDTO;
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
public class TipoProfiloServiceImpl implements TipoProfiloService {

    @Autowired
    RestTemplate restTemplate;

    @Override
    public Map<String, Object> ricercaTipoProfilo(HttpServletRequest request, XTipoProfiloRicercaDTO xTipoProfiloRicercaDTO) throws ActivityPayPensFEException {

        log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_INIZIO);
        try {
            String url = Utility.getMicroservizioMsOrchestratoreUrl() + "tipoProfilo/ricercaTipoProfilo";
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + Constants.LOG_LABEL_URL + url);

            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            HttpEntity<XTipoProfiloRicercaDTO> entity = new HttpEntity<>(xTipoProfiloRicercaDTO, Utility.creaHeaders(utenteInSessioneDTO.getCodiceFiscale(),true));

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
