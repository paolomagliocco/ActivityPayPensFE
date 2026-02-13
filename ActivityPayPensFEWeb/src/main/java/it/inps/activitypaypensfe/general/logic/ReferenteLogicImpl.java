package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.ReferenteDTO;
import it.inps.activitypaypensfe.general.service.ReferenteService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class ReferenteLogicImpl implements ReferenteLogic {

    @Autowired
    private ReferenteService referenteService;

    @Override
    public Map<String, Object> ricercaReferenti(HttpServletRequest request, String nomeReferente, String cognomeReferente, String emailReferente, String areaReferente, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : " + this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            ReferenteDTO referenteDTO = new ReferenteDTO();
            if (nomeReferente != null && !nomeReferente.trim().equals(""))
                referenteDTO.setNome(nomeReferente);
            if (cognomeReferente != null && !cognomeReferente.trim().equals(""))
                referenteDTO.setCognome(cognomeReferente);
            if (emailReferente != null && !emailReferente.trim().equals(""))
                referenteDTO.setIndirizzoEmail(emailReferente);
            if (areaReferente != null && !areaReferente.trim().equals(""))
                referenteDTO.setArea(areaReferente);
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                referenteDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                referenteDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

            responseMap = this.referenteService.ricercaReferenti(request, referenteDTO);
            log.debug("Fine metodo : " + this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }
}
