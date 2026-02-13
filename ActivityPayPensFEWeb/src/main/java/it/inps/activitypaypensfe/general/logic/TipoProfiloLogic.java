package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface TipoProfiloLogic {

    Map<String, Object> ricercaTipoProfilo(HttpServletRequest request, String idTipoProfilo, String descrizione, String amLibCodice, String dataInserimento, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

}
