package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.PrioritaDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface PrioritaService {

    Map<String, Object> estraiTutteLePriorita(HttpServletRequest request, PrioritaDTO prioritaDTO) throws ActivityPayPensFEException;
}
