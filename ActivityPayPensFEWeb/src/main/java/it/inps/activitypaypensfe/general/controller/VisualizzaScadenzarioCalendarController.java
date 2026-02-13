package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.VisualizzaScadenzarioCalendarLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/visualizzaScadenzarioCalendar")
public class VisualizzaScadenzarioCalendarController {

    @Autowired
    private VisualizzaScadenzarioCalendarLogic visualizzaScadenzarioCalendarLogic;

    @GetMapping(value = "/visualizzaScadenzarioCalendar.html")
    public ModelAndView visualizzaScadenzarioCalendarLogic(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.visualizzaScadenzarioCalendarLogic.visualizzaScadenzarioCalendarLogic(request);
    }

}
