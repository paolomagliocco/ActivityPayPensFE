package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.GanttDTO;
import org.springframework.web.servlet.ModelAndView;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

public interface DettaglioAttivitaLogic {

    ModelAndView attivitaInScadenza(HttpServletRequest request) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivita(HttpServletRequest request, String idAttivita, String categoria, String titolo, String descrizione, String dataInizio, String dataFine, String autore, String gruppoLavoro, String jobCollegati, String idAttivitaPadre, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaInScadenza(HttpServletRequest request, String idAttivita, String categoria, String titolo, String descrizione, String dataInizio, String dataFine, String autore, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    ModelAndView attivita(HttpServletRequest request) throws ActivityPayPensFEException;

    Map<String, Object> numeroAttivitaPerGiorno(HttpServletRequest request, String dataInizioRicerca, String dataFineRicerca, String idGantt) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaPerAnnoMese(HttpServletRequest request, String mese, String anno, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaListPerDataFineDaA(HttpServletRequest request, String idAttivitaPadre, String dataFineDa, String dataFineA, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaByDataInizioMinoreDataFineMaggiore(HttpServletRequest request, String idAttivitaPadre, String dataInizio, String dataFine, Long idGantt, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException;

    Map<String, Object> salvaAttivita(HttpServletRequest request, String idAttivita, String categoria, String titolo, String descrizione, String dataInizio, String oraInizio, String dataFine, String oraFine, String autore, String gruppoLavoro, String jobCollegati, String estemporanea, String idStatoAttivita, String sottoattivitaFlag, String percentualeAvanzamento, String note,String idPrototipoMailAssociata, Long progressivo, Long idGantt, List<GanttDTO> ganttDTOList) throws ActivityPayPensFEException;

    Map<String, Object> eliminaAttivita(HttpServletRequest request, String idAttivita) throws ActivityPayPensFEException;

    Map<String, Object> copiaAttivitaMese(HttpServletRequest request, String meseDaCopiare, String annoDaCopiare, String meseInCuiCopiare, String annoInCuiCopiare) throws ActivityPayPensFEException;

    Map<String, Object> estraiAttivita(HttpServletRequest request, String idGantt, String nomeGantt, String dataInizioEstr, String oraInizioEstr, String dataFineEstr, String oraFineEstr, String tipologiaFile, String tipoOrdinamentoSelezionato, String descrizioneOrdinamento, String paginaChiamante) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaByDataInizio(HttpServletRequest request,String dataInizio) throws ActivityPayPensFEException;

    Map<String, Object> aggiornaListaAttivitaParallele(HttpServletRequest request, List<DettaglioAttivitaDTO> attivitaList) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaByIdGantt(HttpServletRequest request, String idGantt) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaByNomeAttivita(HttpServletRequest request, String nomeAttivita);
}
