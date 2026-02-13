package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.GruppoConContenutoDTO;
import it.inps.activitypaypensfe.general.model.GruppoDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface GruppoDiLavoroService {

    Map<String, Object> estraiTuttiGruppiDiLavoro(HttpServletRequest request) throws ActivityPayPensFEException;
    Map<String, Object> cercaGruppiByGanttId(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException;

    Map<String, Object> estraiGruppiConFiltro(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException;

    Map<String, Object> salvaGruppoInCreazione(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException;

    Map<String, Object> estraiGruppoDaModificareById(HttpServletRequest request, Long idGruppo) throws ActivityPayPensFEException;

    Map<String, Object> salvaGruppoInModifica(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException;

    Map<String, Object> eliminaInteroGruppo(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException;
}
