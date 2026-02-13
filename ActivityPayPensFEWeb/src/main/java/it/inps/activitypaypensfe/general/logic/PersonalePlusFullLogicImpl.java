package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.GruppoDTO;
import it.inps.activitypaypensfe.general.model.PersonalePlusFullDTO;
import it.inps.activitypaypensfe.general.service.PersonalePlusFullService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class PersonalePlusFullLogicImpl implements PersonalePlusFullLogic {

    @Autowired
    private PersonalePlusFullService personalePlusFullService;


    @Override
    public Map<String, Object> cercaComponentiPerGruppoByNomeCognome(HttpServletRequest request, String nomeComponente, String cognomeComponente) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            PersonalePlusFullDTO personalePlusFullDTO = new PersonalePlusFullDTO();
            if (nomeComponente != null && !nomeComponente.trim().equals(""))
                personalePlusFullDTO.setNome(nomeComponente);
            if (cognomeComponente != null && !cognomeComponente.trim().equals(""))
                personalePlusFullDTO.setCognome(cognomeComponente);

            responseMap = this.personalePlusFullService.cercaComponentiPerGruppoByNomeCognome(request, personalePlusFullDTO);
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> cercaReferentiPerGruppoByNomeCognome(HttpServletRequest request, String nomeReferente, String cognomeReferente) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            PersonalePlusFullDTO personalePlusFullDTO = new PersonalePlusFullDTO();
            if (nomeReferente != null && !nomeReferente.trim().equals(""))
                personalePlusFullDTO.setNome(nomeReferente);
            if (cognomeReferente != null && !cognomeReferente.trim().equals(""))
                personalePlusFullDTO.setCognome(cognomeReferente);

            responseMap = this.personalePlusFullService.cercaReferentiPerGruppoByNomeCognome(request, personalePlusFullDTO);
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

}
