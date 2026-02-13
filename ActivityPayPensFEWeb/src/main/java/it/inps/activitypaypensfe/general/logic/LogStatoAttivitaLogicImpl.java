package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.LogStatoAttivitaDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.LogStatoAttivitaService;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

@Slf4j
@Service
public class LogStatoAttivitaLogicImpl implements LogStatoAttivitaLogic{

    @Autowired
    private LogStatoAttivitaService logStatoAttivitaService;

    @Override
    public List<LogStatoAttivitaDTO> getLogsByAttivita(HttpServletRequest request, Long idAttivita) throws ActivityPayPensFEException {
        UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);
        log.info("UTENTE IN SESSIONE: {}" ,utenteInSessioneDTO);
        return logStatoAttivitaService.getLogsByAttivita(request, idAttivita, utenteInSessioneDTO);
    }
}
