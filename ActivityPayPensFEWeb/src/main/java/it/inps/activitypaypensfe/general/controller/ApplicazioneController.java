package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.ApplicazioneLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/applicazione")
public class ApplicazioneController {

    @Autowired
    private ApplicazioneLogic applicazioneLogic;

    @PostMapping(value = "/ricercaApplicazionePerNome")
    public Map<String, Object> ricercaApplicazionePerNome(HttpServletRequest request,
                                                          @RequestParam(value = "nomeApplicazione", required = false) String nomeApplicazione) throws ActivityPayPensFEException {

        return this.applicazioneLogic.ricercaApplicazionePerNome(request, nomeApplicazione);
    }

}