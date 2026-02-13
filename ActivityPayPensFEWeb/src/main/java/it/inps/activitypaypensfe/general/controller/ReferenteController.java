package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.ReferenteLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/referente")
public class ReferenteController {

    @Autowired
    private ReferenteLogic referenteLogic;
    @PostMapping(value = "/ricercaReferenti")
    public Map<String, Object> ricercaReferenti(HttpServletRequest request,
                                                         @RequestParam(value = "nomeReferente", required = false) String nomeReferente,
                                                         @RequestParam(value = "cognomeReferente", required = false) String cognomeReferente,
                                                         @RequestParam(value = "emailReferente", required = false) String emailReferente,
                                                         @RequestParam(value = "areaReferente", required = false) String areaReferente,
                                                         @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                         @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.referenteLogic.ricercaReferenti(request, nomeReferente, cognomeReferente, emailReferente, areaReferente, paginaCorrente, numeroElementiPerPagina);
    }

}
