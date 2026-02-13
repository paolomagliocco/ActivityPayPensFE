package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.GruppoDiLavoroLogic;
import it.inps.activitypaypensfe.general.logic.PrioritaLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/priorita")
public class PrioritaController {

    @Autowired
    private PrioritaLogic prioritaLogic;
    @PostMapping(value = "/estraiTutteLePriorita")
    public Map<String, Object> estraiTutteLePriorita(HttpServletRequest request,
                                                         @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                         @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.prioritaLogic.estraiTutteLePriorita(request, paginaCorrente, numeroElementiPerPagina);
    }

}
