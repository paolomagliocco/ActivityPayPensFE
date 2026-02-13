package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.AutenticazioneLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

@RestController
@RequestMapping()
public class AutenticazioneController {

    @Autowired
    private AutenticazioneLogic autenticazioneLogic;

    @GetMapping(value = {"", "index", "index.html"})
    public ModelAndView autenticazione(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.autenticazioneLogic.autenticazione(request);
    }

}
