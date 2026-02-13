package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.EmailSearchCriteriaDTO;
import it.inps.activitypaypensfe.general.model.EmailTracciamentoDTO;
import it.inps.activitypaypensfe.general.model.PaginatedResponse;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.AmministratoreService;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;

@Slf4j
@Service
public class AmministratoreLogicImpl implements AmministratoreLogic {

    @Autowired
    private AmministratoreService amministratoreService;

    @Override
    public ModelAndView gestioneMail(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            ModelAndView modelAndView = new ModelAndView("/amministratore/gestione-mail/gestione-mail");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);

            this.amministratoreService.gestioneMail(request);

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

    @Override
    public ModelAndView gestioneDestinatari(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            ModelAndView modelAndView = new ModelAndView("/amministratore/gestione-destinatari/gestione-destinatari");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);

            this.amministratoreService.gestioneMail(request);

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }


    @Override
    public PaginatedResponse<EmailTracciamentoDTO> ricercaStoricoEmailPaginated(HttpServletRequest request, EmailSearchCriteriaDTO searchCriteria) throws ActivityPayPensFEException {
        try {
            return amministratoreService.gestioneStoricoEmailPaginated(request, searchCriteria);
        } catch (Exception e) {
            throw new ActivityPayPensFEException("Errore durante la gestione dello storico delle email: " + e.getMessage(), e);
        }
    }

    @Override
    public ModelAndView gestioneGanttMultipli(HttpServletRequest request) throws ActivityPayPensFEException {
        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            ModelAndView modelAndView = new ModelAndView("/amministratore/gestione-gantt-multipli/gestione-gantt-multipli");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);

            this.amministratoreService.gestioneMail(request);

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

    @Override
    public ModelAndView gestioneAnagraficaGruppi(HttpServletRequest request) {
        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            ModelAndView modelAndView = new ModelAndView("/amministratore/gestione-anagrafica-gruppi/gestione-anagrafica-gruppi");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);

            this.amministratoreService.gestioneMail(request);

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

}
