package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.VisualizzaGanttLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/visualizzaGantt")
public class VisualizzaGanttController {

    @Autowired
    private VisualizzaGanttLogic visualizzaGanttLogic;

    @GetMapping(value = "/visualizzaGantt.html")
    public ModelAndView visualizzaGantt(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.visualizzaGanttLogic.visualizzaGantt(request);
    }

    @PostMapping(value = "/ricercaAttivitaSuGantt", produces = MediaType.APPLICATION_JSON_VALUE)
    public Map<String, Object> ricercaAttivitaSuGantt(HttpServletRequest request,
                                                      @RequestParam(value = "idAttivitaPadre", required = false) String idAttivitaPadre,
                                                      @RequestParam(value = "titolo", required = false) String titolo,
                                                      @RequestParam(value = "dataInizio", required = false) String dataInizio,
                                                      @RequestParam(value = "dataFine", required = false) String dataFine,
                                                      @RequestParam(value = "dataFineDa", required = false) String dataFineDa,
                                                      @RequestParam(value = "dataFineA", required = false) String dataFineA,
                                                      @RequestParam(value = "valoreOrdinamento", required = false) Integer valoreOrdinamento,
                                                      @RequestParam(value = "idGantt", required = false) Long idGantt,
                                                      @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                      @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.visualizzaGanttLogic.ricercaAttivitaSuGantt(request, idAttivitaPadre, titolo, dataInizio, dataFine,dataFineDa, dataFineA, valoreOrdinamento, idGantt, paginaCorrente,numeroElementiPerPagina);
    }


    @PostMapping(value = "/ricercaAttivitaOrdinateSuGantt", produces = MediaType.APPLICATION_JSON_VALUE)
    public Map<String, Object> ricercaAttivitaOrdinateSuGantt(HttpServletRequest request,
                                                      @RequestParam(value = "idAttivitaPadre", required = false) String idAttivitaPadre,
                                                       @RequestParam(value = "dataInizio", required = false) String dataInizio,
                                                      @RequestParam(value = "dataFine", required = false) String dataFine,
                                                      @RequestParam(value = "valoreOrdinamento", required = false) Integer valoreOrdinamento,
                                                      @RequestParam(value = "idGantt", required = false) Long idGantt,
                                                      @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                      @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.visualizzaGanttLogic.ricercaAttivitaOrdinateSuGantt(request, idAttivitaPadre, dataInizio, dataFine, valoreOrdinamento, idGantt, paginaCorrente,numeroElementiPerPagina);
    }


}
