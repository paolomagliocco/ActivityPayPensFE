package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.XTipoProfiloRicercaDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface TipoProfiloService {

    Map<String, Object> ricercaTipoProfilo(HttpServletRequest request, XTipoProfiloRicercaDTO xTipoProfiloRicercaDTO) throws ActivityPayPensFEException;

}
