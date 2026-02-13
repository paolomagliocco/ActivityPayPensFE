package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.GanttDTO;
import it.inps.activitypaypensfe.general.model.GruppoConContenutoDTO;
import it.inps.activitypaypensfe.general.model.StatoGanttDTO;
import it.inps.activitypaypensfe.general.model.GanttConContenutoDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface GanttMultipliService {

    Map<String, Object> estraiGanttMultipli(HttpServletRequest request, GanttDTO ganttDTO) throws ActivityPayPensFEException;

    Map<String, Object> estraiTuttiGliStatiDelGantt(HttpServletRequest request, StatoGanttDTO statoGanttDTO) throws ActivityPayPensFEException;

    Map<String, Object> salvaGanttInCreazione(HttpServletRequest request, GanttConContenutoDTO ganttConContenutoDTO) throws ActivityPayPensFEException;

    Map<String, Object> estraiGanttDaModificareById(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException;

    Map<String, Object> salvaGanttInModifica(HttpServletRequest request, GanttConContenutoDTO ganttConContenutoDTO) throws ActivityPayPensFEException;

    Map<String, Object> salvaStatoGanttInApprovato(HttpServletRequest request, String idGanttDaApprovare) throws ActivityPayPensFEException;

    Map<String, Object> eliminaInteroGanttById(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException;

    Map<String, Object> cercaGanttCondivisiByNome(HttpServletRequest request, String nomeGantt) throws ActivityPayPensFEException;

    Map<String, Object> estraiTuttiGantt(HttpServletRequest request) throws ActivityPayPensFEException;
}
