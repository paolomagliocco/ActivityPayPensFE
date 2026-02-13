package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.DestinatarioMailLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/destinatarioMail")
public class DestinatarioMailController {

    @Autowired
    private DestinatarioMailLogic destinatarioMailLogic;

    @PostMapping(value = "/ricercaDestinatari")
    public Map<String, Object> ricercaDestinatari(HttpServletRequest request,
                                  @RequestParam(value = "id", required = false) String id,
                                  @RequestParam(value = "alias", required = false) String alias,
                                  @RequestParam(value = "nominativo", required = false) String nominativo,
                                  @RequestParam(value = "indirizzoMail", required = false) String indirizzoMail,
                                  @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                  @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.destinatarioMailLogic.ricercaDestinatari(request, id, alias, nominativo, indirizzoMail, paginaCorrente, numeroElementiPerPagina);
    }

    @PostMapping(value = "/salvaDestinatarioMail")
    public Map<String, Object> salvaDestinatarioMail(HttpServletRequest request,
                                     @RequestParam(value = "idDestinatario", required = false) String idDestinatario,
                                     @RequestParam(value = "alias") String alias,
                                     @RequestParam(value = "nominativo") String nominativo,
                                     @RequestParam(value = "indirizzoMail") String indirizzoMail) throws ActivityPayPensFEException {

        return this.destinatarioMailLogic.salvaDestinatarioMail(request, idDestinatario, alias, nominativo, indirizzoMail);
    }

    @PostMapping(value = "/eliminaDestinatarioMailById")
    public Map<String, Object> eliminaDestinatarioMailById(HttpServletRequest request,
                                           @RequestParam(value = "id", required = false) String id) throws ActivityPayPensFEException {

        return this.destinatarioMailLogic.eliminaDestinatarioMailById(request, id);
    }

}
