package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.*;
import it.inps.activitypaypensfe.general.service.DirezioneService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class DirezioneLogicImpl implements DirezioneLogic {

    @Autowired
    private DirezioneService direzioneService;

    @Override
    public Map<String, Object> estraiTutteLeDirezioni(HttpServletRequest request, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            DirezioneDTO direzioneDTO = new DirezioneDTO();
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                direzioneDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                direzioneDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

            responseMap = this.direzioneService.estraiTutteLeDirezioni(request, direzioneDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }
}
