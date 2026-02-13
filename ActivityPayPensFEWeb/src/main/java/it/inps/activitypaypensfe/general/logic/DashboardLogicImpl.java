package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.RicercaAttivitaSupervisorDTO;
import it.inps.activitypaypensfe.general.model.RicercaAttivitaUserDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.model.UtenteRegistratoDTO;
import it.inps.activitypaypensfe.general.service.DashboardService;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class DashboardLogicImpl implements DashboardLogic {

    @Autowired
    private DashboardService dashboardService;


    @Override
    public ModelAndView dashboardUserPersonalizzata(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            log.debug("Metodo  autenticazione() di : AutenticazioneLogicImpl");
            log.debug("Utente Loggato : ", utenteInSessioneDTO.getNome() + " - "+utenteInSessioneDTO.getCognome());

            ModelAndView modelAndView = new ModelAndView("dashboard/user/dashboard-user");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);

            modelAndView.addObject("dataUltimoAggiornamento", Utility.localDateTimeToDateString(LocalDateTime.now(), Constants.DATE_FORMAT));

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }


    @Override
    public ModelAndView dashboardSupervisorPersonalizzata(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            log.debug("Metodo  autenticazione() di : AutenticazioneLogicImpl");
            log.debug("Utente Loggato : ", utenteInSessioneDTO.getNome() + " - "+utenteInSessioneDTO.getCognome());

            ModelAndView modelAndView = new ModelAndView("dashboard/supervisor/dashboard-supervisor");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);

            modelAndView.addObject("dataUltimoAggiornamento", Utility.localDateTimeToDateString(LocalDateTime.now(), Constants.DATE_FORMAT));

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }




    @Override
    public ModelAndView dashboardAdminPersonalizzata(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            log.debug("Metodo  autenticazione() di : AutenticazioneLogicImpl");
            log.debug("Utente Loggato : ", utenteInSessioneDTO.getNome() + " - "+utenteInSessioneDTO.getCognome());

            ModelAndView modelAndView = new ModelAndView("dashboard/admin/dashboard-admin");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);

            modelAndView.addObject("dataUltimoAggiornamento", Utility.localDateTimeToDateString(LocalDateTime.now(), Constants.DATE_FORMAT));

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }


    @Override
    public Map<String, Object> cercaAttivitaAssociateAiGruppiDelloUser(HttpServletRequest request, String titoloAttivita, String descrizioneAttivita, String dataInizio, String dataFine, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {
        return null;
    }


    @Override
    public Map<String, Object> cercaTutteAttivitaLegateAlTipoUtente(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException {
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            responseMap = this.dashboardService.cercaTutteAttivitaLegateAlTipoUtente(request, utenteRegistratoDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> cercaGanttPerTipoUtenteByIdGantt(HttpServletRequest request, List<Long> idGanttList, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException{
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            responseMap = this.dashboardService.cercaGanttPerTipoUtenteByIdGantt(request, idGanttList, utenteRegistratoDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> cercaTuttiGruppiLegatiAlTipoUtente(HttpServletRequest request, UtenteRegistratoDTO utenteRegistratoDTO) throws ActivityPayPensFEException{
        log.debug("Inizio metodo : "+this.getClass().getSimpleName());
        try {
            Map<String, Object> responseMap;
            responseMap = this.dashboardService.cercaTuttiGruppiLegatiAlTipoUtente(request, utenteRegistratoDTO);
            log.debug("Fine metodo : "+this.getClass().getSimpleName());
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

}
