package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.service.StoricoStatoGanttService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class StoricoStatoGanttLogicImpl implements StoricoStatoGanttLogic {

    @Autowired
    private StoricoStatoGanttService storicoStatoGanttService;

    @Override
    public Map<String, Object> ricercaStoricoStatoGanttByIdGantt(HttpServletRequest request, String idGantt) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);
            responseMap = this.storicoStatoGanttService.ricercaStoricoStatoGanttByIdGantt(request, idGantt);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }
}
