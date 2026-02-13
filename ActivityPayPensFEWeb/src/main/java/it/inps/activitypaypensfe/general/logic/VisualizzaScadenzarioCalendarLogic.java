package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

public interface VisualizzaScadenzarioCalendarLogic {

    ModelAndView visualizzaScadenzarioCalendarLogic(HttpServletRequest request) throws ActivityPayPensFEException;

}
