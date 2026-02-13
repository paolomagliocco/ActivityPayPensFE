package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.PersonalePlusFullLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/personalePlusFull")
public class PersonalePlusFullController {

    @Autowired
    private PersonalePlusFullLogic personalePlusFullLogic;

    @PostMapping(value = "/cercaComponentiPerGruppoByNomeCognome")
    public Map<String, Object> cercaComponentiPerGruppoByNomeCognome(HttpServletRequest request,
                                                         @RequestParam(value = "nomeComponente", required = false) String nomeComponente,
                                                         @RequestParam(value = "cognomeComponente", required = false) String cognomeComponente) throws ActivityPayPensFEException {

        return this.personalePlusFullLogic.cercaComponentiPerGruppoByNomeCognome(request, nomeComponente, cognomeComponente);
    }
    @PostMapping(value = "/cercaReferentiPerGruppoByNomeCognome")
    public Map<String, Object> cercaReferentiPerGruppoByNomeCognome(HttpServletRequest request,
                                                                     @RequestParam(value = "nomeReferente", required = false) String nomeReferente,
                                                                     @RequestParam(value = "cognomeReferente", required = false) String cognomeReferente) throws ActivityPayPensFEException {

        return this.personalePlusFullLogic.cercaReferentiPerGruppoByNomeCognome(request, nomeReferente, cognomeReferente);
    }


}
