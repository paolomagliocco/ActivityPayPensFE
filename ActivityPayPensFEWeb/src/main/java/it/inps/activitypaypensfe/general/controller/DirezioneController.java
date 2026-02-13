package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.DirezioneLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/direzione")
public class DirezioneController {

    @Autowired
    private DirezioneLogic direzioneLogic;
    @PostMapping(value = "/estraiTutteLeDirezioni")
    public Map<String, Object> estraiTutteLeDirezioni(HttpServletRequest request,
                                                         @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                         @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.direzioneLogic.estraiTutteLeDirezioni(request, paginaCorrente, numeroElementiPerPagina);
    }

}
