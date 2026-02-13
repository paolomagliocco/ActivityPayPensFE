package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.ApplicazioneDTO;
import it.inps.activitypaypensfe.general.service.ApplicazioneService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class ApplicazioneLogicImpl implements ApplicazioneLogic {

    @Autowired
    private ApplicazioneService applicazioneService;


    @Override
    public Map<String, Object> ricercaApplicazionePerNome(HttpServletRequest request, String nomeApplicazione) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);
            responseMap = this.applicazioneService.ricercaApplicazioniPerNome(request, nomeApplicazione);
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

}
