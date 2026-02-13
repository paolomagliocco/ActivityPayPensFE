package it.inps.activitypaypensfe.general.logic;


import com.fasterxml.jackson.core.JsonProcessingException;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.GruppoConContenutoDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface GruppoDiLavoroLogic {

    Map<String, Object> estraiTuttiGruppiDiLavoro(HttpServletRequest request) throws ActivityPayPensFEException;

    Map<String, Object> cercaGruppiByGanttId(HttpServletRequest request, Long idGantt) throws ActivityPayPensFEException;

    Map<String, Object> estraiGruppiConFiltro(HttpServletRequest request, String nomeGruppo, String emailGruppo, String referenteGruppo, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> salvaGruppoInCreazione(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException, JsonProcessingException;

    Map<String, Object> estraiGruppoDaModificareById(HttpServletRequest request, String idGruppoDaModificare) throws ActivityPayPensFEException, JsonProcessingException;

    Map<String, Object> salvaGruppoInModifica(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException;

    Map<String, Object> eliminaInteroGruppo(HttpServletRequest request, GruppoConContenutoDTO gruppoConContenutoDTO) throws ActivityPayPensFEException;
}
