package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface TimeLineService {

    Map<String, Object> attivitaTimeLine(HttpServletRequest request, String idGantt, String numeroMesi) throws ActivityPayPensFEException;

}
