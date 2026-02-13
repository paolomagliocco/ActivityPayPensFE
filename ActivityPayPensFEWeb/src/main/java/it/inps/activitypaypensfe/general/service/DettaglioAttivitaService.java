package it.inps.activitypaypensfe.general.service;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaRicercaDTO;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

public interface DettaglioAttivitaService {

    Map<String, Object> ricercaAttivita(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaInScadenza(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> numeroAttivitaPerGiorno(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaPerAnnoMese(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaListPerDataFineDaA(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaByDataInizioMinoreDataFineMaggiore(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> salvaAttivita(HttpServletRequest request, DettaglioAttivitaDTO dettaglioAttivitaDTO) throws ActivityPayPensFEException;

    Map<String, Object> eliminaAttivita(HttpServletRequest request, Long id) throws ActivityPayPensFEException;

    Map<String, Object> copiaAttivitaMese(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> estraiAttivita(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaSuGantt(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaOrdinateSuGantt(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaByDataInizio(HttpServletRequest request, DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO) throws ActivityPayPensFEException;

    Map<String, Object> aggiornaListaAttivitaParallele(HttpServletRequest request, List<DettaglioAttivitaDTO> attivitaList) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaByIdGantt(HttpServletRequest request, String idGantt) throws ActivityPayPensFEException;

    Map<String, Object> ricercaAttivitaByNomeAttivita(HttpServletRequest request, String nomeAttivita) throws ActivityPayPensFEException;
}
