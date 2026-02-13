package it.inps.activitypaypensfe.general.controller;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

@Slf4j
@Controller
@RequestMapping("/paginazione")
public class PaginazioneController {

    @PostMapping(value = "/paginazione.html")
    public ModelAndView paginazione(HttpServletRequest request,
                                    @RequestParam(value = "listSize", required = false) String listSize,
                                    @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                    @RequestParam(value = "elementiPerPaginaSelezionati", required = false) String elementiPerPaginaSelezionati,
                                    @RequestParam(value = "idDivPaginazione", required = false) String idDivPaginazione) {

        ModelAndView modelAndView = new ModelAndView("paginazione/paginazione");
        modelAndView.addObject("listSize", listSize);
        modelAndView.addObject("paginaCorrente", paginaCorrente);
        modelAndView.addObject("elementiPerPaginaSelezionati", elementiPerPaginaSelezionati);
        modelAndView.addObject("idDivPaginazione", idDivPaginazione);
        return modelAndView;
    }

    @PostMapping(value = "/paginazione-attivita-supervisor.html")
    public ModelAndView paginazioneAttivitaSupervisor(HttpServletRequest request,
                                    @RequestParam(value = "listSize", required = false) String listSize,
                                    @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                    @RequestParam(value = "elementiPerPaginaSelezionati", required = false) String elementiPerPaginaSelezionati,
                                    @RequestParam(value = "idDivPaginazione", required = false) String idDivPaginazione) {

        ModelAndView modelAndView = new ModelAndView("dashboard/supervisor/paginazione-attivita-supervisor");
        modelAndView.addObject("listSize", listSize);
        modelAndView.addObject("paginaCorrente", paginaCorrente);
        modelAndView.addObject("elementiPerPaginaSelezionati", elementiPerPaginaSelezionati);
        modelAndView.addObject("idDivPaginazione", idDivPaginazione);
        return modelAndView;
    }


    @PostMapping(value = "/paginazione-gantt-supervisor.html")
    public ModelAndView paginazioneGanttSupervisor(HttpServletRequest request,
                                                      @RequestParam(value = "listSize", required = false) String listSize,
                                                      @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                      @RequestParam(value = "elementiPerPaginaSelezionati", required = false) String elementiPerPaginaSelezionati,
                                                      @RequestParam(value = "idDivPaginazione", required = false) String idDivPaginazione) {

        ModelAndView modelAndView = new ModelAndView("dashboard/supervisor/paginazione-gantt-supervisor");
        modelAndView.addObject("listSize", listSize);
        modelAndView.addObject("paginaCorrente", paginaCorrente);
        modelAndView.addObject("elementiPerPaginaSelezionati", elementiPerPaginaSelezionati);
        modelAndView.addObject("idDivPaginazione", idDivPaginazione);
        return modelAndView;
    }

}
