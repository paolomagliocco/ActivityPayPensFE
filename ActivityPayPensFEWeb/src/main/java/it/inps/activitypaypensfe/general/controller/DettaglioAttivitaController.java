package it.inps.activitypaypensfe.general.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.logic.DettaglioAttivitaLogic;
import it.inps.activitypaypensfe.general.logic.TipoStatoAttivitaLogic;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.GanttDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/attivita")
public class DettaglioAttivitaController {

    @Autowired
    private DettaglioAttivitaLogic dettaglioAttivitaLogic;

    @Autowired
    private TipoStatoAttivitaLogic tipoStatoAttivitaLogic;

    @Autowired
    private ObjectMapper objectMapper;

    @GetMapping(value = "/attivitaInScadenza.html")
    public ModelAndView attivitaInScadenza(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.attivitaInScadenza(request);
    }

    @PostMapping(value = "/ricercaAttivita")
    public Map<String, Object> ricercaAttivita(HttpServletRequest request,
                               @RequestParam(value = "idAttivita", required = false) String idAttivita,
                               @RequestParam(value = "categoria", required = false) String categoria,
                               @RequestParam(value = "titolo", required = false) String titolo,
                               @RequestParam(value = "descrizione", required = false) String descrizione,
                               @RequestParam(value = "dataInizio", required = false) String dataInizio,
                               @RequestParam(value = "dataFine", required = false) String dataFine,
                               @RequestParam(value = "autore", required = false) String autore,
                               @RequestParam(value = "gruppoLavoro", required = false) String gruppoLavoro,
                               @RequestParam(value = "jobCollegati", required = false) String jobCollegati,
                               @RequestParam(value = "idAttivitaPadre", required = false) String idAttivitaPadre,
                               @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                               @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.ricercaAttivita(request, idAttivita, categoria, titolo, descrizione, dataInizio, dataFine, autore, gruppoLavoro, jobCollegati, idAttivitaPadre, paginaCorrente, numeroElementiPerPagina);
    }

    @PostMapping(value = "/ricercaAttivitaInScadenza")
    public Map<String, Object> ricercaAttivitaInScadenza(HttpServletRequest request,
                                         @RequestParam(value = "idAttivita", required = false) String idAttivita,
                                         @RequestParam(value = "categoria", required = false) String categoria,
                                         @RequestParam(value = "titolo", required = false) String titolo,
                                         @RequestParam(value = "descrizione", required = false) String descrizione,
                                         @RequestParam(value = "dataInizio", required = false) String dataInizio,
                                         @RequestParam(value = "dataFine", required = false) String dataFine,
                                         @RequestParam(value = "autore", required = false) String autore,
                                         @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                         @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.ricercaAttivitaInScadenza(request, idAttivita, categoria, titolo, descrizione, dataInizio, dataFine, autore, paginaCorrente, numeroElementiPerPagina);
    }

    //pagina della ricerca delle attivita cliccando sul pulsante della home
    @GetMapping(value = "/attivita.html")
    public ModelAndView attivita(HttpServletRequest request) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.attivita(request);
    }

    //cerca i Attivita per tutto il mese indicato
    @PostMapping(value = "/ricercaAttivitaPerAnnoMese")
    public Map<String, Object> ricercaAttivitaPerAnnoMese(HttpServletRequest request,
                                          @RequestParam(value = "mese", required = false) String mese,
                                          @RequestParam(value = "anno", required = false) String anno,
                                          @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                          @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.ricercaAttivitaPerAnnoMese(request, mese, anno, paginaCorrente, numeroElementiPerPagina);
    }

    //cerca i Attivita per le date indicate
    @PostMapping(value = "/ricercaAttivitaListPerDataFineDaA")
    public Map<String, Object> ricercaAttivitaListPerDataFineDaA(HttpServletRequest request,
                                                 @RequestParam(value = "idAttivitaPadre", required = false) String idAttivitaPadre,
                                                 @RequestParam(value = "dataFineDa", required = false) String dataFineDa,
                                                 @RequestParam(value = "dataFineA", required = false) String dataFineA,
                                                 @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                 @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.ricercaAttivitaListPerDataFineDaA(request, idAttivitaPadre, dataFineDa, dataFineA, paginaCorrente, numeroElementiPerPagina);
    }

    @PostMapping(value = "/salvaAttivita")
    public Map<String, Object> salvaAttivita(HttpServletRequest request,
                             @RequestParam(value = "idAttivita", required = false) String idAttivita,
                             @RequestParam(value = "categoria", required = false) String categoria,
                             @RequestParam(value = "titolo", required = false) String titolo,
                             @RequestParam(value = "descrizione", required = false) String descrizione,
                             @RequestParam(value = "dataInizio", required = false) String dataInizio,
                             @RequestParam(value = "oraInizio", required = false) String oraInizio,
                             @RequestParam(value = "dataFine", required = false) String dataFine,
                             @RequestParam(value = "oraFine", required = false) String oraFine,
                             @RequestParam(value = "autore", required = false) String autore,
                             @RequestParam(value = "gruppoLavoro", required = false) String gruppoLavoro,
                             @RequestParam(value = "jobCollegati", required = false) String jobCollegati,
                             @RequestParam(value = "idStatoAttivita", required = false) String idStatoAttivita,
                             @RequestParam(value = "sottoattivitaFlag", required = false) String sottoattivitaFlag,
                             @RequestParam(value = "estemporanea", required = false) String estemporanea,
                             @RequestParam(value = "percentualeAvanzamento", required = false) String percentualeAvanzamento,
                             @RequestParam(value = "note", required = false) String note,
                             @RequestParam(value = "prototipoMail", required = false)String idPrototipoMailAssociata,
                             @RequestParam(value = "progressivo", required = false) Long progressivo,
                             @RequestParam(value = "idGantt", required = false) Long idGantt,
                             @RequestParam(value = "listaGanttCondivisiSelezionati", required = false) String listaGanttCondivisiSelezionatiJson) throws ActivityPayPensFEException, JsonProcessingException {

        List<GanttDTO> ganttDTOList = objectMapper.readValue(listaGanttCondivisiSelezionatiJson, new TypeReference<List<GanttDTO>>() {});
        return this.dettaglioAttivitaLogic.salvaAttivita(request, idAttivita, categoria, titolo, descrizione, dataInizio, oraInizio, dataFine, oraFine, autore, gruppoLavoro, jobCollegati, estemporanea, idStatoAttivita, sottoattivitaFlag,percentualeAvanzamento,note, idPrototipoMailAssociata, progressivo, idGantt, ganttDTOList);
    }

    //cerca i Attivita per data inizio minore e data fine maggiore delle date indicate
    @PostMapping(value = "/ricercaAttivitaByDataInizioMinoreDataFineMaggiore")
    public Map<String, Object> ricercaAttivitaByDataInizioMinoreDataFineMaggiore(HttpServletRequest request,
                                                                 @RequestParam(value = "idAttivitaPadre", required = false) String idAttivitaPadre,
                                                                 @RequestParam(value = "dataInizio", required = false) String dataInizio,
                                                                 @RequestParam(value = "dataFine", required = false) String dataFine,
                                                                 @RequestParam(value = "idGantt", required = false) Long idGantt,
                                                                 @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                                 @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(request, idAttivitaPadre, dataInizio, dataFine, idGantt, paginaCorrente, numeroElementiPerPagina);
    }


    @PostMapping(value = "/eliminaAttivita")
    public Map<String, Object> eliminaAttivita(HttpServletRequest request,
                               @RequestParam(value = "idAttivita", required = false) String idAttivita) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.eliminaAttivita(request, idAttivita);
    }

    //copia attivita di tutto il mese selezionata in un altro mese
    @PostMapping(value = "/copiaAttivitaMese")
    public Map<String, Object> copiaAttivitaMese(HttpServletRequest request,
                                 @RequestParam(value = "meseDaCopiare", required = false) String meseDaCopiare,
                                 @RequestParam(value = "annoDaCopiare", required = false) String annoDaCopiare,
                                 @RequestParam(value = "meseInCuiCopiare", required = false) String meseInCuiCopiare,
                                 @RequestParam(value = "annoInCuiCopiare", required = false) String annoInCuiCopiare) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.copiaAttivitaMese(request, meseDaCopiare, annoDaCopiare, meseInCuiCopiare, annoInCuiCopiare);
    }

    @PostMapping(value = "/estraiAttivita", produces = MediaType.APPLICATION_JSON_VALUE)
    public Map<String, Object>  estraiAttivita(HttpServletRequest request,
                                                                 @RequestParam(value = "idGantt", required = false) String idGantt,
                                                                 @RequestParam(value = "nomeGantt", required = false) String nomeGantt,
                                                                 @RequestParam(value = "dataInizioEstr", required = false) String dataInizioEstr,
                                                                 @RequestParam(value = "oraInizioEstr", required = false) String oraInizioEstr,
                                                                 @RequestParam(value = "dataFineEstr", required = false) String dataFineEstr,
                                                                 @RequestParam(value = "oraFineEstr", required = false) String oraFineEstr,
                                                                 @RequestParam(value = "tipologiaFile", required = false) String tipologiaFile,
                                                                 @RequestParam(value = "tipoOrdinamentoSelezionato", required = false) String tipoOrdinamentoSelezionato,
                                                                 @RequestParam(value = "descrizioneOrdinamento", required = false) String descrizioneOrdinamento,
                                                                 @RequestParam(value = "paginaChiamante", required = false) String paginaChiamante
                                               ) throws ActivityPayPensFEException {

        return this.dettaglioAttivitaLogic.estraiAttivita(request, idGantt, nomeGantt, dataInizioEstr, oraInizioEstr, dataFineEstr, oraFineEstr,tipologiaFile,tipoOrdinamentoSelezionato, descrizioneOrdinamento, paginaChiamante);
    }


    //cerca tutte le Attivita che hanno la data inizio (compreso l'orario) uguale all'attività corrente
    @PostMapping(value = "/ricercaAttivitaByDataInizio")
    public Map<String, Object> ricercaAttivitaByDataInizio(HttpServletRequest request, @RequestParam(value = "dataInizio", required = false) String dataInizio) throws ActivityPayPensFEException {
        return this.dettaglioAttivitaLogic.ricercaAttivitaByDataInizio(request, dataInizio);
    }


    @PostMapping("/aggiornaListaAttivitaParallele")
    public Map<String, Object> aggiornaListaAttivitaParallele(HttpServletRequest request, @RequestBody List<DettaglioAttivitaDTO> attivitaList) throws ActivityPayPensFEException {
        return this.dettaglioAttivitaLogic.aggiornaListaAttivitaParallele(request, attivitaList);
    }

    @PostMapping("/estraiTuttiGliStatiAttivita")
    public Map<String, Object> estraiTuttiGliStatiAttivita(HttpServletRequest request,
                                                           @RequestParam(value = "paginaCorrente", required = false) String paginaCorrente,
                                                           @RequestParam(value = "numeroElementiPerPagina", required = false) String numeroElementiPerPagina) throws ActivityPayPensFEException {
        Map<String, Object> responseMap = this.tipoStatoAttivitaLogic.findAll(request);
        return responseMap;
    }

    @PostMapping(value = "/ricercaAttivitaByIdGantt")
    public Map<String, Object> ricercaAttivitaByIdGantt(HttpServletRequest request, @RequestParam(value = "idGantt", required = false) String idGantt) throws ActivityPayPensFEException {
        return this.dettaglioAttivitaLogic.ricercaAttivitaByIdGantt(request, idGantt);
    }

    @PostMapping(value = "/ricercaAttivitaByNomeAttivita")
    public Map<String, Object> ricercaAttivitaByNomeAttivita(HttpServletRequest request, @RequestParam(value = "nomeAttivita", required = false) String nomeAttivita) throws ActivityPayPensFEException {
        return this.dettaglioAttivitaLogic.ricercaAttivitaByNomeAttivita(request, nomeAttivita);
    }

}
