package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.ScadenzaAttivitaCalendarLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/scadenzaAttivitaCalendar")
public class ScadenzaAttivitaCalendarController {

    @Autowired
    private ScadenzaAttivitaCalendarLogic scadenzaAttivitaCalendarLogic;

    @GetMapping(value = "/scadenzaAttivitaCalendar.html")
    public ModelAndView scadenzaAttivitaCalendar(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.scadenzaAttivitaCalendarLogic.scadenzaAttivitaCalendar(request);
    }

}
