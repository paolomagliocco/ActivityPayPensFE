package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.HomeLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/home")
public class HomeController {

    @Autowired
    private HomeLogic homeLogic;

    @GetMapping(value  = "/home.html")
    public ModelAndView home(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.homeLogic.home(request);
    }

}
