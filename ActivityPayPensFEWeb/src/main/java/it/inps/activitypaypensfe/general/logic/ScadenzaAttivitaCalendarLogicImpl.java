package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

@Slf4j
@Service
public class ScadenzaAttivitaCalendarLogicImpl implements ScadenzaAttivitaCalendarLogic {

    @Override
    public ModelAndView scadenzaAttivitaCalendar(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            ModelAndView modelAndView = new ModelAndView("/scadenza-Attivita-calendar/scadenza-Attivita-calendar");
            modelAndView.addObject("utenteInSessione", utenteInSessioneDTO);

//            Map responseMap = this.scadenzaAttivitaCalendarService.scadenzaAttivitaCalendar(request);
//            modelAndView.addObject("tipoProfiloList", responseMap.get("tipoProfiloList"));

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

}
