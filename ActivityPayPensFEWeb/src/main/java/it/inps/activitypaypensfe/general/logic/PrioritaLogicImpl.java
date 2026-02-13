package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.PrioritaDTO;
import it.inps.activitypaypensfe.general.service.PrioritaService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class PrioritaLogicImpl implements PrioritaLogic {

    @Autowired
    private PrioritaService prioritaService;


    @Override
    public Map<String, Object> estraiTutteLePriorita(HttpServletRequest request, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            PrioritaDTO prioritaDTO = new PrioritaDTO();
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                prioritaDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                prioritaDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

            responseMap = this.prioritaService.estraiTutteLePriorita(request, prioritaDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }
}
