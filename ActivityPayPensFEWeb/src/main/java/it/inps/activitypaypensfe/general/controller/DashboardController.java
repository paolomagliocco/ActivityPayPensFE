package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.DashboardLogic;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.GruppoDTO;
import it.inps.activitypaypensfe.general.model.UtenteRegistratoDTO;
import it.inps.activitypaypensfe.general.utility.Utility;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    @Autowired
    private DashboardLogic dashboardLogic;

    @Autowired
    private ObjectMapper objectMapper;


    @GetMapping(value  = "/user/dashboard-user.html")
    public ModelAndView dashboardUser(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.dashboardLogic.dashboardUserPersonalizzata(request);
    }

    @GetMapping(value  = "/supervisor/dashboard-supervisor.html")
    public ModelAndView dashboardSupervisor(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.dashboardLogic.dashboardSupervisorPersonalizzata(request);
    }

    @GetMapping(value  = "/admin/dashboard-admin.html")
    public ModelAndView dashboardAdmin(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.dashboardLogic.dashboardAdminPersonalizzata(request);
    }



    // nota: ho bisogno dell informazione dell utente (per esempio utenteRegistrato o utenteInSessione) DA FARE ....
    @PostMapping(value = "/user/cercaAttivitaAssociateAiGruppiDelloUser")
    public Map<String, Object> cercaAttivitaAssociateAiGruppiDelloUser(HttpServletRequest request,
                                                     @RequestParam(value = "titoloAttivita", required = false) String titoloAttivita,
                                                     @RequestParam(value = "descrizioneAttivita", required = false) String descrizioneAttivita,
                                                     @RequestParam(value = "dataInizio", required = false) String dataInizio,
                                                     @RequestParam(value = "dataFine", required = false) String dataFine,
                                                     @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                     @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.dashboardLogic.cercaAttivitaAssociateAiGruppiDelloUser(request, titoloAttivita, descrizioneAttivita, dataInizio, dataFine, paginaCorrente, numeroElementiPerPagina);
    }


    // Questo metodo lo faccio in comune tra i 3 profili (user - supervisor - admin) e poi lo differenzio nel Datamanagement con logica di estrazione differente
    @PostMapping(value = "/cercaTutteAttivitaLegateAlTipoUtente")
    public Map<String, Object> cercaTutteAttivitaLegateAlTipoUtente(HttpServletRequest request) throws ActivityPayPensFEException {
        UtenteRegistratoDTO utenteRegistratoDTO = Utility.getUtenteRegistratoDTO(request);
        return this.dashboardLogic.cercaTutteAttivitaLegateAlTipoUtente(request, utenteRegistratoDTO);
    }


    @PostMapping(value = "/cercaGanttPerTipoUtenteByIdGantt")
    public Map<String, Object> cercaGanttPerTipoUtenteByIdGantt(HttpServletRequest request,
                                                                 @RequestParam(value = "listaGanttId", required = false)  String listaGanttId) throws ActivityPayPensFEException, JsonProcessingException {
        UtenteRegistratoDTO utenteRegistratoDTO = Utility.getUtenteRegistratoDTO(request);
        List<Long> idGanttList = objectMapper.readValue(listaGanttId, new TypeReference<List<Long>>() {});
        return this.dashboardLogic.cercaGanttPerTipoUtenteByIdGantt(request, idGanttList, utenteRegistratoDTO);
    }

    @PostMapping(value = "/cercaTuttiGruppiLegatiAlTipoUtente")
    public Map<String, Object> cercaTuttiGruppiLegatiAlTipoUtente(HttpServletRequest request) throws ActivityPayPensFEException, JsonProcessingException {
        UtenteRegistratoDTO utenteRegistratoDTO = Utility.getUtenteRegistratoDTO(request);
        return this.dashboardLogic.cercaTuttiGruppiLegatiAlTipoUtente(request, utenteRegistratoDTO);
    }

}
