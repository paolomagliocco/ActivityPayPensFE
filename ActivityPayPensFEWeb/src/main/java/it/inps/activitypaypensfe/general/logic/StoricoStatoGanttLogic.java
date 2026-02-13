package it.inps.activitypaypensfe.general.logic;


import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface StoricoStatoGanttLogic {

    Map<String, Object> ricercaStoricoStatoGanttByIdGantt(HttpServletRequest request, String idGantt) throws ActivityPayPensFEException;
}
