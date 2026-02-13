package it.inps.activitypaypensfe.general.controller;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.AmministratoreLogic;
import it.inps.activitypaypensfe.general.model.EmailSearchCriteriaDTO;
import it.inps.activitypaypensfe.general.model.EmailTracciamentoDTO;
import it.inps.activitypaypensfe.general.model.PaginatedResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeFormatterBuilder;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoField;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/amministratore")
public class AmministratoreController {

    @Autowired
    private AmministratoreLogic amministratoreLogic;

    // DA FARE COME GESTIONE DESTINATARI CON IL LOGIC
    // (PERCHE' SE CLICCO SU HOME E TORNO INDIETRO E POI RI-CLICCO NEL MENU NON FUNZIONA)
    @GetMapping(value = "/gestioneGanttMultipli.html")
    public ModelAndView gestioneGanttMultipli(HttpServletRequest request) throws ActivityPayPensFEException {
        return this.amministratoreLogic.gestioneGanttMultipli(request);
    }

    @GetMapping(value = "/gestioneAnagraficaGruppi.html")
    public ModelAndView gestioneAnagraficaGruppi(HttpServletRequest request) throws ActivityPayPensFEException {
        return this.amministratoreLogic.gestioneAnagraficaGruppi(request);
    }

    @GetMapping(value = "/gestioneMail.html")
    public ModelAndView gestioneMail(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.amministratoreLogic.gestioneMail(request);
    }

    @GetMapping(value = "/gestioneDestinatari.html")
    public ModelAndView gestioneDestinatari(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.amministratoreLogic.gestioneDestinatari(request);
    }

    // Endpoint per visualizzare la pagina
    @GetMapping(value = "/gestioneStoricoEmail.html")
    public ModelAndView visualizzaPaginaGestioneStoricoEmail() {
        return new ModelAndView("/amministratore/gestione-storico-email/gestione-storico-email");
    }

    @GetMapping(value = "/api/gestioneStoricoEmailPaginated")
    public ResponseEntity<PaginatedResponse<EmailTracciamentoDTO>> ricercaStoricoEmailPaginated(
            HttpServletRequest request,
            @RequestParam Map<String, String> allRequestParams,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) throws ActivityPayPensFEException {

        EmailSearchCriteriaDTO searchCriteria = mapToSearchCriteriaDTO(allRequestParams);
        searchCriteria.setPage(page);
        searchCriteria.setSize(size);

        PaginatedResponse<EmailTracciamentoDTO> emailResults = amministratoreLogic.ricercaStoricoEmailPaginated(request, searchCriteria);
        return ResponseEntity.ok(emailResults);
    }


    private EmailSearchCriteriaDTO mapToSearchCriteriaDTO(Map<String, String> allRequestParams) {
        EmailSearchCriteriaDTO searchCriteria = new EmailSearchCriteriaDTO();

        searchCriteria.setMittente(getValueIfPresent(allRequestParams, "mittente"));
        searchCriteria.setDestinatarioMailA(getValueIfPresent(allRequestParams, "destinatarioMailA"));
        searchCriteria.setDestinatarioMailCC(getValueIfPresent(allRequestParams, "destinatarioMailCC"));
        searchCriteria.setDestinatarioMailCCN(getValueIfPresent(allRequestParams, "destinatarioMailCCN"));
        searchCriteria.setOggetto(getValueIfPresent(allRequestParams, "oggetto"));
        searchCriteria.setTesto(getValueIfPresent(allRequestParams, "testo"));

        searchCriteria.setDataInizio(parseDateTime(allRequestParams.get("dataInizio")));
        searchCriteria.setDataFine(parseDateTime(allRequestParams.get("dataFine")));
        searchCriteria.setGetEsitoInvio(parseBoolean(getValueIfPresent(allRequestParams, "esitoInvio")));

        return searchCriteria;
    }

    private Boolean parseBoolean(String value) {
        return value != null ? Boolean.valueOf(value) : null;
    }

    private String getValueIfPresent(Map<String, String> params, String key) {
        String value = params.get(key);
        return (StringUtils.hasText(value)) ? value : null;
    }

    protected LocalDateTime parseDateTime(String dateTimeStr) {
        if (!StringUtils.hasText(dateTimeStr)) {
            return null;
        }
        try {
            DateTimeFormatter formatter = new DateTimeFormatterBuilder()
                    .appendPattern("yyyy-MM-dd'T'HH:mm[:ss]")
                    .parseDefaulting(ChronoField.SECOND_OF_MINUTE, 0)
                    .toFormatter();
            return LocalDateTime.parse(dateTimeStr, formatter);
        } catch (DateTimeParseException e) {
            return null;
        }
    }

}
