package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.web.servlet.error.ErrorController;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

@Slf4j
@Controller
public class PageNotFoundController implements ErrorController {

    @RequestMapping("/error")
    public ModelAndView handleError(HttpServletRequest request) {
        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            ModelAndView modelAndView = new ModelAndView("404");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);
            return modelAndView;
        } catch (Exception e) {
            log.debug(this.getClass().getSimpleName() + " - " + new Exception().getStackTrace()[0].getMethodName() + " - descrizione errore", e.getMessage());
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

}