package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.LogStatoAttivitaLogic;
import it.inps.activitypaypensfe.general.model.LogStatoAttivitaDTO;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

@Slf4j
@RestController
@RequestMapping("/audit/attivita")
public class LogStatoAttivitaController {

    @Autowired
    private LogStatoAttivitaLogic logStatoAttivitaLogic;

    @GetMapping("/{idAttivita}/logs")
    public ResponseEntity<List<LogStatoAttivitaDTO>> getLogsByAttivita(HttpServletRequest request, @PathVariable Long idAttivita) throws ActivityPayPensFEException {
        log.info("Request: {}", request);
        List<LogStatoAttivitaDTO> logs = logStatoAttivitaLogic.getLogsByAttivita(request, idAttivita);
        log.info("Logs: {}", logs);
        return ResponseEntity.ok(logs);
    }
}
