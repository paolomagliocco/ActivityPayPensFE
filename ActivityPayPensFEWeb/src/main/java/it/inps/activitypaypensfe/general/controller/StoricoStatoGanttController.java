package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.StoricoStatoGanttLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/storicoStatoGantt")
public class StoricoStatoGanttController {

    @Autowired
    private StoricoStatoGanttLogic storicoStatoGanttLogic;

    @PostMapping(value = "/ricercaStoricoStatoGanttByIdGantt")
    public Map<String, Object> ricercaStoricoStatoGanttByIdGantt(HttpServletRequest request,
                                                         @RequestParam(value = "idGanttPerStorico", required = false) String idGanttPerStorico) throws ActivityPayPensFEException {

        return this.storicoStatoGanttLogic.ricercaStoricoStatoGanttByIdGantt(request, idGanttPerStorico);
    }

}
