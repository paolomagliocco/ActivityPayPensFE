package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.TimeLineLogic;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/timeLine")
public class TimeLineController {

    @Autowired
    private TimeLineLogic timelineLogic;

    @GetMapping(value = "/timeLine.html")
    public ModelAndView timeLine(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.timelineLogic.timeLine(request);
    }

    @PostMapping(value = "/attivitaTimeLine")
    public Map<String, Object> attivitaTimeLine(HttpServletRequest request,
                             @RequestParam(value = "idGantt", required = false) String idGantt,
                             @RequestParam(value = "numeroMesi", required = false) String numeroMesi) throws ActivityPayPensFEException {

        return this.timelineLogic.attivitaTimeLine(request, idGantt, numeroMesi);
    }

}
