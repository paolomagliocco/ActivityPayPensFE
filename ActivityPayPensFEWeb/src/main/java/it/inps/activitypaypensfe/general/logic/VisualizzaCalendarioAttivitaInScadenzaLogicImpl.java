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
public class VisualizzaCalendarioAttivitaInScadenzaLogicImpl implements VisualizzaCalendarioAttivitaInScadenzaLogic {

    @Override
    public ModelAndView visualizzaCalendarioAttivitaInScadenza(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            ModelAndView modelAndView = new ModelAndView("/visualizza-calendario-attivita-in-scadenza/visualizza-calendario-attivita-in-scadenza");
            modelAndView.addObject("utenteInSessione", utenteInSessioneDTO);

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

}
