package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.DettaglioAttivitaLogic;
import it.inps.activitypaypensfe.general.logic.VisualizzaCalendarioAttivitaInScadenzaLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/visualizzaCalendarioAttivitaInScadenza")
public class VisualizzaCalendarioAttivitaInScadenzaController {

    @Autowired
    private VisualizzaCalendarioAttivitaInScadenzaLogic visualizzaCalendarioAttivitaInScadenzaLogic;

    @Autowired
    private DettaglioAttivitaLogic dettaglioAttivitaLogic;

    @GetMapping(value = "/visualizzaCalendarioAttivitaInScadenza.html")
    public ModelAndView visualizzaCalendarioAttivitaInScadenza(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.visualizzaCalendarioAttivitaInScadenzaLogic.visualizzaCalendarioAttivitaInScadenza(request);
    }

    @PostMapping(value = "/numeroAttivitaPerGiorno")
    public Map<String, Object> numeroAttivitaPerGiorno(HttpServletRequest request,
                                    @RequestParam(value = "dataInizioRicerca", required = false) String dataInizioRicerca,
                                    @RequestParam(value = "dataFineRicerca", required = false) String dataFineRicerca,
                                    @RequestParam(value = "idGantt", required = false) String idGantt) throws ActivityPayPensFEException {
        return this.dettaglioAttivitaLogic.numeroAttivitaPerGiorno(request, dataInizioRicerca, dataFineRicerca, idGantt);
    }


}
