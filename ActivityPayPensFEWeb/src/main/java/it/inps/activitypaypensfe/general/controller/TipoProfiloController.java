package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.TipoProfiloLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/tipoProfilo")
public class TipoProfiloController {

    @Autowired
    private TipoProfiloLogic tipoProfiloLogic;

    @PostMapping(value = "/ricercaTipoProfilo")
    public Map<String, Object> ricercaTipoProfilo(HttpServletRequest request,
                                  @RequestParam(value = "idTipoProfilo", required = false) String idTipoProfilo,
                                  @RequestParam(value = "descrizione", required = false) String descrizione,
                                  @RequestParam(value = "amLibCodice", required = false) String amLibCodice,
                                  @RequestParam(value = "dataInserimento", required = false) String dataInserimento,
                                  @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                  @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.tipoProfiloLogic.ricercaTipoProfilo(request, idTipoProfilo, descrizione, amLibCodice, dataInserimento, paginaCorrente, numeroElementiPerPagina);
    }

}
