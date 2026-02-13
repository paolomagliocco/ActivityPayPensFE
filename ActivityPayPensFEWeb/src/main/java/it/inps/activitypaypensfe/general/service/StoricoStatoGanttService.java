package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;


import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface StoricoStatoGanttService {

    Map<String, Object> ricercaStoricoStatoGanttByIdGantt(HttpServletRequest request, String idGantt) throws ActivityPayPensFEException;
}
