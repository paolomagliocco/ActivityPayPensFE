package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.UtenteRegistratoDTO;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

public interface DashboardLogic {

    ModelAndView dashboardUserPersonalizzata(HttpServletRequest request) throws ActivityPayPensFEException;

    ModelAndView dashboardSupervisorPersonalizzata(HttpServletRequest request) throws ActivityPayPensFEException;

    ModelAndView dashboardAdminPersonalizzata(HttpServletRequest request) throws ActivityPayPensFEException;

    Map<String, Object> cercaAttivitaAssociateAiGruppiDelloUser(HttpServletRequest request, String titoloAttivita, String descrizioneAttivita, String dataInizio, String dataFine, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> cercaTutteAttivitaLegateAlTipoUtente(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException;

    Map<String, Object> cercaGanttPerTipoUtenteByIdGantt(HttpServletRequest request, List<Long> idGanttList, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException;

    Map<String, Object> cercaTuttiGruppiLegatiAlTipoUtente(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException;
}
