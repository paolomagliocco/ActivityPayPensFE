package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.TimeLineService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@Slf4j
@Service
public class TimeLineLogicImpl implements TimeLineLogic {

    @Autowired
    private TimeLineService timelineService;

    @Override
    public ModelAndView timeLine(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            ModelAndView modelAndView = new ModelAndView("/timeLine/timeLine");
            modelAndView.addObject("utenteInSessione", utenteInSessioneDTO);

            Map<String, Object> responseMap = this.timelineService.attivitaTimeLine(request, null,"6");
            modelAndView.addObject("attivitaList", responseMap.get("timeLineList"));

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> attivitaTimeLine(HttpServletRequest request, String idGantt, String numeroMesi) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            responseMap = this.timelineService.attivitaTimeLine(request, idGantt, numeroMesi);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

}
