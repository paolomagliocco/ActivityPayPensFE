package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.PrototipoMailLogic;
import it.inps.activitypaypensfe.general.model.GanttConContenutoDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/prototipoMail")
public class PrototipoMailController {

    @Autowired
    private PrototipoMailLogic prototipoMailLogic;

    @PostMapping(value = "/ricercaMail")
    public Map<String, Object> ricercaMail(HttpServletRequest request,
                           @RequestParam(value = "id", required = false) String id,
                           @RequestParam(value = "alias", required = false) String alias,
                           @RequestParam(value = "oggetto", required = false) String oggetto,
                           @RequestParam(value = "testo", required = false) String testo,
                           @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                           @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.prototipoMailLogic.ricercaMail(request, id, alias, oggetto, testo, paginaCorrente, numeroElementiPerPagina);
    }

    @PostMapping(value = "/salvaPrototipoMail")
    public Map<String, Object> salvaPrototipoMail(HttpServletRequest request,
                                  @RequestParam(value = "idMail", required = false) String idMail,
                                  @RequestParam(value = "alias") String alias,
                                  @RequestParam(value = "destinatariA", required = false) String destinatariA,
                                  @RequestParam(value = "destinatariCC", required = false) String destinatariCC,
                                  @RequestParam(value = "destinatariCCN", required = false) String destinatariCCN,
                                  @RequestParam(value = "oggetto") String oggetto,
                                  @RequestParam(value = "testo") String testo,
                                  @RequestParam(value = "note", required = false) String note) throws ActivityPayPensFEException {

        return this.prototipoMailLogic.salvaPrototipoMail(request, idMail, alias, destinatariA, destinatariCC, destinatariCCN, oggetto, testo, note);
    }

    @PostMapping(value = "/eliminaPrototipoMailById")
    public Map<String, Object> eliminaPrototipoMailById(HttpServletRequest request,
                                        @RequestParam(value = "id", required = false) String id) throws ActivityPayPensFEException {

        return this.prototipoMailLogic.eliminaPrototipoMailById(request, id);
    }

    @PostMapping(value = "/inviaMail")
    public Map<String, Object> inviaMail(HttpServletRequest request,
                            @RequestParam(value = "files", required = false) MultipartFile[] multipartFile,
                            @RequestParam(value = "destinatariA") String destinatariA,
                            @RequestParam(value = "destinatariCC", required = false) String destinatariCC,
                            @RequestParam(value = "destinatariCCN", required = false) String destinatariCCN,
                            @RequestParam(value = "oggetto") String oggetto,
                            @RequestParam(value = "testo") String testo) throws ActivityPayPensFEException {

        return this.prototipoMailLogic.inviaMail(request, multipartFile, destinatariA, destinatariCC, destinatariCCN, oggetto, testo);
    }

    @PostMapping(value = "/inviaMailDiSalvataggioGantt")
    public Map<String, Object> inviaMailDiSalvataggioGantt(HttpServletRequest request,
                                         @RequestParam(value = "titoloGantt") String titoloGantt,
                                         @RequestParam(value = "statoGantt") String statoGantt,
                                         @RequestParam(value = "prioritaGantt") String prioritaGantt,
                                         @RequestParam(value = "direzioneGantt") String direzioneGantt,
                                         @RequestParam(value = "nomeUtenteCreatore") String nomeUtenteCreatore,
                                         @RequestParam(value = "destinatariA") String destinatariA,
                                         @RequestParam(value = "destinatariCC") String destinatariCC,
                                         @RequestParam(value = "oggetto") String oggetto) throws ActivityPayPensFEException {
       return this.prototipoMailLogic.inviaMailDiSalvataggioGantt(request, titoloGantt, statoGantt, prioritaGantt,
               direzioneGantt, nomeUtenteCreatore, destinatariA, destinatariCC, oggetto);
    }

}
