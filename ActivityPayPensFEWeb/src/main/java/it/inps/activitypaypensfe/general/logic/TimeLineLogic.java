package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface TimeLineLogic {

    ModelAndView timeLine(HttpServletRequest request) throws ActivityPayPensFEException;

    Map<String, Object> attivitaTimeLine(HttpServletRequest request, String idAttivita, String numeroMesi) throws ActivityPayPensFEException;

}
