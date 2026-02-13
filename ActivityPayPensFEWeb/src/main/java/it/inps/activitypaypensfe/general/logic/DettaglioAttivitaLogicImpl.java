package it.inps.activitypaypensfe.general.logic;

import it.inps.activitypaypensfe.general.exceptions.ActivityPayPensFEException;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaDTO;
import it.inps.activitypaypensfe.general.model.DettaglioAttivitaRicercaDTO;
import it.inps.activitypaypensfe.general.model.GanttDTO;
import it.inps.activitypaypensfe.general.model.UtenteInSessioneDTO;
import it.inps.activitypaypensfe.general.service.DettaglioAttivitaService;
import it.inps.activitypaypensfe.general.utility.Constants;
import it.inps.activitypaypensfe.general.utility.Utility;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.ModelAndView;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;
import org.xhtmlrenderer.pdf.ITextRenderer;

import javax.servlet.http.HttpServletRequest;
import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class DettaglioAttivitaLogicImpl implements DettaglioAttivitaLogic {

    @Autowired
    private TipoStatoAttivitaLogic tipoStatoAttivitaLogic;

    @Autowired
    private DettaglioAttivitaService dettaglioAttivitaService;

    @Autowired
    private TemplateEngine thymeleafTemplateEngine;

    @Override
    public ModelAndView attivitaInScadenza(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            ModelAndView modelAndView = new ModelAndView("attivita/attivita-in-scadenza");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);
            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivita(HttpServletRequest request, String idAttivita, String categoria, String titolo, String descrizione, String dataInizio, String dataFine, String autore, String gruppoLavoro, String jobCollegati, String idAttivitaPadre, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = getDettaglioAttivitaRicercaDTO(idAttivita, categoria, titolo, descrizione, dataInizio);
            if (dataFine != null && !dataFine.trim().equals("")) {
                LocalDateTime dataFineDate = Utility.dateStringToLocalDateTime(dataFine.trim() + Constants.LOCALDATETIME_23_59_59);
                dettaglioAttivitaRicercaDTO.setDataFine(Utility.addDays(dataFineDate, 1L));
            }
            if (autore != null && !autore.trim().equals("")) dettaglioAttivitaRicercaDTO.setAutore(autore.trim());
            if (gruppoLavoro != null && !gruppoLavoro.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setGruppoLavoro(gruppoLavoro.trim());
            if (jobCollegati != null && !jobCollegati.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setJobCollegati(jobCollegati.trim());
            if (idAttivitaPadre != null && !idAttivitaPadre.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setIdAttivitaPadre(Long.parseLong(idAttivitaPadre.trim()));
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));
            responseMap = this.dettaglioAttivitaService.ricercaAttivita(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    static DettaglioAttivitaRicercaDTO getDettaglioAttivitaRicercaDTO(String idAttivita, String categoria, String titolo, String descrizione, String dataInizio) throws ActivityPayPensFEException {
        DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();
        if (idAttivita != null && !idAttivita.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setId(Long.parseLong(idAttivita.trim()));
        if (categoria != null && !categoria.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setCategoria(categoria.trim());
        if (titolo != null && !titolo.trim().equals("")) dettaglioAttivitaRicercaDTO.setTitolo(titolo.trim());
        if (descrizione != null && !descrizione.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setDescrizione(descrizione.trim());
        if (dataInizio != null && !dataInizio.trim().equals(""))
            dettaglioAttivitaRicercaDTO.setDataInizio(Utility.dateStringToLocalDateTime(dataInizio.trim() + Constants.LOCALDATETIME_MEZZANOTTE));
        return dettaglioAttivitaRicercaDTO;
    }

    @Override
    public Map<String, Object> ricercaAttivitaInScadenza(HttpServletRequest request, String idAttivita, String categoria, String titolo, String descrizione, String dataInizio, String dataFine, String autore, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = getDettaglioAttivitaRicercaDTO(idAttivita, categoria, titolo, descrizione, dataInizio);
            //per i Attivita in scadenza faccio la ricerca per data fine adesso in modo da mostrare solo i Attivita che scadono dal giorno dopo oggi
            dettaglioAttivitaRicercaDTO.setDataFine(Utility.addDays(LocalDateTime.now(), 1L));
            if (autore != null && !autore.trim().equals("")) dettaglioAttivitaRicercaDTO.setAutore(autore.trim());
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));
            dettaglioAttivitaRicercaDTO.setIntestazioneFlag(false);
            responseMap = this.dettaglioAttivitaService.ricercaAttivitaInScadenza(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public ModelAndView attivita(HttpServletRequest request) throws ActivityPayPensFEException {

        UtenteInSessioneDTO utenteInSessioneDTO = null;

        try {
            utenteInSessioneDTO = Utility.getUtenteInSessione(request);
            ModelAndView modelAndView = new ModelAndView("attivita/attivita");
            modelAndView.addObject(Constants.KEY_UTENTE_IN_SESSIONE, utenteInSessioneDTO);
            
            Map<String, Object> responseMap = this.tipoStatoAttivitaLogic.findAll(request);
            modelAndView.addObject("tipoStatoAttivitaList", responseMap.get("tipoStatoAttivitaList"));
            return modelAndView;
        } catch (Exception e) {
            return Utility.paginaErrore(utenteInSessioneDTO, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> numeroAttivitaPerGiorno(HttpServletRequest request, String dataInizioRicerca, String dataFineRicerca, String idGantt) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();
            if (dataInizioRicerca != null && !dataInizioRicerca.trim().equals("")) {
                dettaglioAttivitaRicercaDTO.setDataFineRicercaDa(Utility.dateStringToLocalDateTime(dataInizioRicerca.trim() + Constants.LOCALDATETIME_MEZZANOTTE));
            }
            if (dataFineRicerca != null && !dataFineRicerca.trim().equals("")) {
                dettaglioAttivitaRicercaDTO.setDataFineRicercaA(Utility.dateStringToLocalDateTime(dataFineRicerca.trim() + Constants.LOCALDATETIME_23_59_59));
            }

            if (idGantt != null && !idGantt.trim().equals("")) {
                dettaglioAttivitaRicercaDTO.setIdGantt(Long.valueOf(idGantt));
            }

            responseMap = this.dettaglioAttivitaService.numeroAttivitaPerGiorno(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaPerAnnoMese(HttpServletRequest request, String mese, String anno, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();
            if (mese != null && !mese.trim().equals("")) dettaglioAttivitaRicercaDTO.setMese(mese);
            if (anno != null && !anno.trim().equals("")) dettaglioAttivitaRicercaDTO.setAnno(anno);
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

            responseMap = this.dettaglioAttivitaService.ricercaAttivitaPerAnnoMese(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaListPerDataFineDaA(HttpServletRequest request, String idAttivitaPadre, String dataFineDa, String dataFineA, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();
            if (idAttivitaPadre != null && !idAttivitaPadre.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setIdAttivitaPadre(Long.parseLong(idAttivitaPadre));
            if (dataFineDa != null && !dataFineDa.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setDataFineRicercaDa(Utility.dateStringToLocalDateTime(dataFineDa));
            if (dataFineA != null && !dataFineA.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setDataFineRicercaA(Utility.dateStringToLocalDateTime(dataFineA));
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

            responseMap = this.dettaglioAttivitaService.ricercaAttivitaListPerDataFineDaA(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaByDataInizioMinoreDataFineMaggiore(HttpServletRequest request, String idAttivitaPadre, String dataInizio, String dataFine, Long idGantt, String paginaCorrente, String numeroElementiPerPagina) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();
            if (idAttivitaPadre != null && !idAttivitaPadre.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setIdAttivitaPadre(Long.parseLong(idAttivitaPadre));
            if (dataInizio != null && !dataInizio.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setDataInizio(Utility.dateStringToLocalDateTime(dataInizio));
            if (dataFine != null && !dataFine.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setDataFine(Utility.dateStringToLocalDateTime(dataFine));
            if (idGantt != null)
                dettaglioAttivitaRicercaDTO.setIdGantt(idGantt);
            if (paginaCorrente != null && !paginaCorrente.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setPaginaCorrente(Integer.parseInt(paginaCorrente.trim()) - 1);
            if (numeroElementiPerPagina != null && !numeroElementiPerPagina.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setNumeroElementiPerPagina(Integer.parseInt(numeroElementiPerPagina.trim()));

            responseMap = this.dettaglioAttivitaService.ricercaAttivitaByDataInizioMinoreDataFineMaggiore(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }


    @Override
    public Map<String, Object> salvaAttivita(HttpServletRequest request, String idAttivita, String categoria, String titolo, String descrizione, String dataInizio, String oraInizio, String dataFine, String oraFine, String autore, String gruppoLavoro, String jobCollegati, String estemporanea, String idStatoAttivita, String sottoattivitaFlag,String percentualeAvanzamento, String note, String idPrototipoMailAssociata, Long progressivo, Long idGantt, List<GanttDTO> ganttDTOList) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            DettaglioAttivitaDTO dettaglioAttivitaDTO = new DettaglioAttivitaDTO();
            dettaglioAttivitaDTO.setAutore(utenteInSessioneDTO.getNome() + " " + utenteInSessioneDTO.getCognome());
            if (idAttivita != null && !idAttivita.trim().equals(""))
                dettaglioAttivitaDTO.setId(Long.parseLong(idAttivita.trim()));
            if (categoria != null && !categoria.trim().equals("")) dettaglioAttivitaDTO.setCategoria(categoria.trim());
            if (titolo != null && !titolo.trim().equals("")) dettaglioAttivitaDTO.setTitolo(titolo.trim());
            if (descrizione != null && !descrizione.trim().equals(""))
                dettaglioAttivitaDTO.setDescrizione(descrizione.trim());
            //if (autore != null && !autore.trim().equals("")) dettaglioAttivitaDTO.setAutore(autore.trim());
            if (gruppoLavoro != null && !gruppoLavoro.trim().equals(""))
                dettaglioAttivitaDTO.setGruppoLavoro(gruppoLavoro.trim());
            if (jobCollegati != null && !jobCollegati.trim().equals(""))
                dettaglioAttivitaDTO.setJobCollegati(jobCollegati.trim());
            if (estemporanea != null && !estemporanea.trim().equals(""))
                dettaglioAttivitaDTO.setEstemporanea(estemporanea.trim().equals("true") ? Boolean.TRUE : Boolean.FALSE);
            if (idStatoAttivita != null && !idStatoAttivita.trim().equals(""))
                dettaglioAttivitaDTO.setIdStatoAttivita(Long.parseLong(idStatoAttivita.trim()));
            if (sottoattivitaFlag != null && !sottoattivitaFlag.trim().equals(""))
                dettaglioAttivitaDTO.setSottoattivitaFlag(sottoattivitaFlag.trim().equals("true") ? Boolean.TRUE : Boolean.FALSE);
            if (percentualeAvanzamento != null && !percentualeAvanzamento.trim().equals(""))
                dettaglioAttivitaDTO.setPercentualeAvanzamento(percentualeAvanzamento.trim());
            if (note != null && !note.trim().equals(""))
                dettaglioAttivitaDTO.setNote(note.trim());
            if (idPrototipoMailAssociata != null && !idPrototipoMailAssociata.trim().equals(""))
                dettaglioAttivitaDTO.setIdPrototipoMailAssociata(Long.parseLong(idPrototipoMailAssociata.trim()));
            if (progressivo != null)
                dettaglioAttivitaDTO.setProgressivo(progressivo);
            if (idGantt != null)
                dettaglioAttivitaDTO.setIdGantt(idGantt);
            if(!ganttDTOList.isEmpty())
                dettaglioAttivitaDTO.setGanttDTOList(ganttDTOList);

            //se intestazione allora non do la possibilita di modificare la data
            LocalDateTime dataInizioLocalDate = dataInizio != null && !dataInizio.trim().equals("") ? Utility.dateStringToLocalDateTime(dataInizio.trim() + "T" + oraInizio.trim()) : null;
            LocalDateTime dataFineLocalDate = dataFine != null && !dataFine.trim().equals("") ? Utility.dateStringToLocalDateTime(dataFine.trim() + "T" + oraFine.trim()) : null;
            dettaglioAttivitaDTO.setDataInizio(dataInizioLocalDate);
            dettaglioAttivitaDTO.setDataFine(dataFineLocalDate);

            //se il Attivita finisce in giornata allora la differenza fra data inizio e fine sarebbe 0
            Long durata = ChronoUnit.DAYS.between(dettaglioAttivitaDTO.getDataInizio(), dettaglioAttivitaDTO.getDataFine());
            dettaglioAttivitaDTO.setDurata(durata.equals(0L) ? 1L : durata);

            dettaglioAttivitaDTO.setCreatoDa(utenteInSessioneDTO.getCodiceFiscale());
            dettaglioAttivitaDTO.setModificatoDa(utenteInSessioneDTO.getCodiceFiscale());
            dettaglioAttivitaDTO.setDataCreazione(LocalDateTime.now());
            dettaglioAttivitaDTO.setDataUltimaModifica(LocalDateTime.now());

            responseMap = this.dettaglioAttivitaService.salvaAttivita(request, dettaglioAttivitaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> eliminaAttivita(HttpServletRequest request, String idAttivita) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);
            responseMap = this.dettaglioAttivitaService.eliminaAttivita(request, Long.parseLong(idAttivita.trim()));
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> copiaAttivitaMese(HttpServletRequest request, String meseDaCopiare, String annoDaCopiare, String meseInCuiCopiare, String annoInCuiCopiare) throws ActivityPayPensFEException {

        try {
            Map<String, Object> responseMap;
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();
            if (meseDaCopiare != null && !meseDaCopiare.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setMeseDaCopiare(meseDaCopiare);
            if (annoDaCopiare != null && !annoDaCopiare.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setAnnoDaCopiare(Long.parseLong(annoDaCopiare));
            if (meseInCuiCopiare != null && !meseInCuiCopiare.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setMeseInCuiCopiare(meseInCuiCopiare);
            if (annoInCuiCopiare != null && !annoInCuiCopiare.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setAnnoInCuiCopiare(Long.parseLong(annoInCuiCopiare));
            dettaglioAttivitaRicercaDTO.setCodiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale());
            responseMap = this.dettaglioAttivitaService.copiaAttivitaMese(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> estraiAttivita(HttpServletRequest request, String idGantt, String nomeGantt, String dataInizioEstr, String oraInizioEstr, String dataFineEstr, String oraFineEstr, String tipologiaFile, String tipoOrdinamentoSelezionato, String descrizioneOrdinamento, String paginaChiamante) throws ActivityPayPensFEException {

        try( ByteArrayOutputStream baos = new ByteArrayOutputStream() ) {
            Map<String, Object> responseMap;
            UtenteInSessioneDTO utenteInSessioneDTO = Utility.getUtenteInSessione(request);

            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();

            LocalDateTime dataInizioEstrLocalDate = dataInizioEstr != null && !dataInizioEstr.trim().equals("") && oraInizioEstr != null && !oraInizioEstr.trim().equals("")
                    ? Utility.dateStringToLocalDateTime(dataInizioEstr.trim() + "T" + oraInizioEstr.trim()) : null;
            LocalDateTime dataFineEstrLocalDate = dataFineEstr != null && !dataFineEstr.trim().equals("") && oraFineEstr != null && !oraFineEstr.trim().equals("")
                    ? Utility.dateStringToLocalDateTime(dataFineEstr.trim() + "T" + oraFineEstr.trim()) : null;

            if (dataInizioEstrLocalDate != null) dettaglioAttivitaRicercaDTO.setDataInizioEstr(dataInizioEstrLocalDate);
            if (dataFineEstrLocalDate != null) dettaglioAttivitaRicercaDTO.setDataFineEstr(dataFineEstrLocalDate);
            if (idGantt != null) dettaglioAttivitaRicercaDTO.setIdGantt(Long.valueOf(idGantt));
            dettaglioAttivitaRicercaDTO.setCodiceFiscaleUtenteLoggato(utenteInSessioneDTO.getCodiceFiscale());

            /* Setto il tipo di ordinamento, in modo che le attività vengano ordinate su Orchestratore */
            dettaglioAttivitaRicercaDTO.setValoreOrdinamento(Integer.parseInt(tipoOrdinamentoSelezionato));
            dettaglioAttivitaRicercaDTO.setPaginaChiamante(paginaChiamante);
            responseMap = this.dettaglioAttivitaService.estraiAttivita(request, dettaglioAttivitaRicercaDTO);

            if(idGantt == null) {
                responseMap.put("titoloGantt", "ESTRAZIONE CEDOLA : GANTT GENERALE" );
            }else{
                responseMap.put("titoloGantt", "ESTRAZIONE CEDOLA : "+nomeGantt);
            }
            responseMap.put("dataInizioEstr", Utility.localDateTimeToDateString(dataInizioEstrLocalDate, Constants.DATE_FORMAT));
            responseMap.put("dataFineEstr", Utility.localDateTimeToDateString(dataFineEstrLocalDate, Constants.DATE_FORMAT));
            responseMap.put("dataProduzione", Utility.localDateTimeToDateString(LocalDateTime.now(), Constants.DATE_FORMAT));
            responseMap.put("descrizioneOrdinamento", descrizioneOrdinamento);
            responseMap.put("attivitaList", responseMap.get("attivitaList"));

            Context ctx = new Context();
            ctx.setVariables(responseMap);
            String processedHtml = "";
            if(tipologiaFile != null && !tipologiaFile.isEmpty() && tipologiaFile.equalsIgnoreCase("Calendario DCSIT"))
                processedHtml = thymeleafTemplateEngine.process("estrazione-attivita", ctx);

            if(tipologiaFile != null && !tipologiaFile.isEmpty() && tipologiaFile.equalsIgnoreCase("Calendario DC Pensioni"))
                processedHtml = thymeleafTemplateEngine.process("estrazione-attivita-semplificata", ctx);
            ITextRenderer itr = new ITextRenderer();
            itr.setDocumentFromString(processedHtml);
            itr.layout();
            itr.createPDF(baos);
            itr.finishPDF();

            responseMap.put("byteArray", baos.toByteArray());
            return responseMap;

        } catch (Exception e) {

            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> ricercaAttivitaByDataInizio(HttpServletRequest request, String dataInizio) throws ActivityPayPensFEException {
        try {
            Map<String, Object> responseMap;
            Utility.getUtenteInSessione(request);

            DettaglioAttivitaRicercaDTO dettaglioAttivitaRicercaDTO = new DettaglioAttivitaRicercaDTO();
            if (dataInizio != null && !dataInizio.trim().equals(""))
                dettaglioAttivitaRicercaDTO.setDataInizio(Utility.dateStringToLocalDateTime(dataInizio));
            responseMap = this.dettaglioAttivitaService.ricercaAttivitaByDataInizio(request, dettaglioAttivitaRicercaDTO);
            return responseMap;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

    @Override
    public Map<String, Object> aggiornaListaAttivitaParallele(HttpServletRequest request, List<DettaglioAttivitaDTO> attivitaList) throws ActivityPayPensFEException {
        Map<String, Object> responseMap = null;
        if(attivitaList != null){
                responseMap = this.dettaglioAttivitaService.aggiornaListaAttivitaParallele(request, attivitaList);
        }
        return responseMap;
    }


    @Override
    public Map<String, Object> ricercaAttivitaByIdGantt(HttpServletRequest request, String idGantt) throws ActivityPayPensFEException {
        Map<String, Object> responseMap = null;
        try {
            Utility.getUtenteInSessione(request);
            if (idGantt != null && !idGantt.trim().equals("")) {
                responseMap = this.dettaglioAttivitaService.ricercaAttivitaByIdGantt(request, idGantt);
                return responseMap;
            }
            return null;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }


    @Override
    public Map<String, Object> ricercaAttivitaByNomeAttivita(HttpServletRequest request, String nomeAttivita) {
        Map<String, Object> responseMap = null;
        try {
            Utility.getUtenteInSessione(request);
            if (nomeAttivita != null) {
                responseMap = this.dettaglioAttivitaService.ricercaAttivitaByNomeAttivita(request, nomeAttivita);
                return responseMap;
            }
            return null;
        } catch (Exception e) {
            return Utility.setErrorMap(Boolean.FALSE, e.getMessage());
        }
    }

}
