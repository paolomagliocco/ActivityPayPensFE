package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

public interface VisualizzaGanttLogic {

    ModelAndView visualizzaGantt(HttpServletRequest request) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaSuGantt(HttpServletRequest request, String idAttivitaPadre, String titolo, String dataInizio, String dataFine,String dataFineDa, String dataFineA, Integer valoreOrdinamento, Long idGantt, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaOrdinateSuGantt(HttpServletRequest request, String idAttivitaPadre, String dataInizio, String dataFine, Integer valoreOrdinamento, Long idGantt, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

}
