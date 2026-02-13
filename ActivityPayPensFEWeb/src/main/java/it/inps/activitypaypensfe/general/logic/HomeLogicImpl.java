package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.HomeService;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.Map;

@Slf4j
@Service
public class HomeLogicImpl implements HomeLogic {

    @Autowired
    private HomeService homeService;

    @Override
    public ModelAndView home(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            log.debug("Metodo  autenticazione() di : AutenticazioneLogicImpl");
            log.debug("Utente Loggato : ", utenteInSessioneDTO.getNome() + " - "+utenteInSessioneDTO.getCognome());

            ModelAndView modelAndView = new ModelAndView("home");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);

            Map<String, Object> responseMap = this.homeService.home(request);
            modelAndView.addObject("attivitaList", responseMap.get("attivitaList"));

            modelAndView.addObject("dataUltimoAggiornamento", Utility.localDateTimeToDateString(LocalDateTime.now(), Constants.DATE_FORMAT));

            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

}
